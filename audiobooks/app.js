/* Audiobooks: the files and the place you stopped live in this browser's own
   database (IndexedDB), never on the internet. Don't move any of this to
   localStorage: lesson pages on this site copy localStorage to a shared table. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var audio = $('audio');
  var books = [], places = {};        // everything on the shelf, and where each book stopped
  var book = null, chapters = [];     // the open book
  var track = 0, wanted = null;       // the file that's loaded, and a jump waiting for it to be ready
  var url = null, dirty = false, lastSave = 0, dragging = false, adding = false;
  var sleep = null, sleepChapter = -1, loadId = 0;

  /* ---------- database ---------- */

  var dbReady = new Promise(function (ok, no) {
    var r = indexedDB.open('jpt-audiobooks', 1);
    r.onupgradeneeded = function () {
      r.result.createObjectStore('books', { keyPath: 'id' });
      r.result.createObjectStore('files');
      r.result.createObjectStore('places', { keyPath: 'id' });
    };
    r.onsuccess = function () { ok(r.result); };
    r.onerror = function () { no(r.error); };
  });
  function ask(store, method) {
    var args = [].slice.call(arguments, 2);
    return dbReady.then(function (db) {
      return new Promise(function (ok, no) {
        var t = db.transaction(store, method.slice(0, 3) === 'get' ? 'readonly' : 'readwrite');
        var s = t.objectStore(store), r = s[method].apply(s, args);
        t.oncomplete = function () { ok(r.result); };
        t.onerror = t.onabort = function () { no(t.error || r.error); };
      });
    });
  }

  /* ---------- small helpers ---------- */

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function clock(s) {
    s = Math.max(0, Math.floor(s || 0));
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0');
    return h ? h + ':' + String(m).padStart(2, '0') + ':' + x : m + ':' + x;
  }
  function spoken(s) {
    var m = Math.round((s || 0) / 60), h = Math.floor(m / 60);
    if (m < 1) return 'less than a minute';
    return (h ? h + ' hr ' : '') + (m % 60 || !h ? m % 60 + ' min' : '');
  }
  function gigabytes(n) { return n > 1e9 ? (n / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(n / 1e6)) + ' MB'; }
  function total(b) { return b.tracks.reduce(function (a, t) { return a + (t.dur || 0); }, 0); }
  function placeIndex(b) {
    var p = places[b.id];
    return p ? Math.max(0, b.tracks.findIndex(function (t) { return t.key === p.track; })) : 0;
  }
  function heard(b) {
    var p = places[b.id], n = p ? p.time : 0;
    if (!p) return 0;
    for (var i = 0, stop = placeIndex(b); i < stop; i++) n += b.tracks[i].dur || 0;
    return n;
  }
  function status(b) {
    var p = places[b.id];
    if (p && p.done) return 'Finished';
    return p && heard(b) > 1 ? spoken((total(b) - heard(b)) / (p.rate || 1)) + ' left' : spoken(total(b));
  }
  function cover(b, small) {
    var c = el('div', 'cover' + (small ? ' small' : ''));
    if (b.cover) { var i = el('img'); i.src = b.cover; i.alt = ''; c.append(i); }
    else c.append(el('span', '', small ? b.title.slice(0, 1).toUpperCase() : b.title));
    return c;
  }
  var noteTimer;
  function note(text, stay) {
    clearTimeout(noteTimer);
    $('note').textContent = text;
    $('note').hidden = !text;
    if (text && !stay) noteTimer = setTimeout(function () { $('note').hidden = true; }, 9000);
  }

  /* ---------- shelf ---------- */

  function drawShelf() {
    books.sort(function (a, b) {
      return ((places[b.id] || {}).at || b.added) - ((places[a.id] || {}).at || a.added);
    });
    var list = $('list');
    list.textContent = '';
    books.forEach(function (b) {
      var a = el('a', 'book'), words = el('div', 'words'), li = el('li');
      a.href = '#' + b.id;
      words.append(el('h2', '', b.title));
      if (b.author) words.append(el('p', 'by', b.author));
      words.append(el('p', 'left', status(b)));
      var p = places[b.id], part = p && p.done ? 1 : heard(b) / (total(b) || 1);
      if (part > 0) {
        var line = el('div', 'line'), fill = el('i');
        fill.style.transform = 'scaleX(' + Math.min(1, part) + ')';
        line.append(fill); words.append(line);
      }
      a.append(cover(b, true), words);
      li.append(a); list.append(li);
    });
    $('empty').hidden = books.length > 0;
    $('add').hidden = !books.length;
    var size = books.reduce(function (n, b) { return n + b.tracks.reduce(function (m, t) { return m + t.size; }, 0); }, 0);
    $('stored').textContent = books.length ? gigabytes(size) + ' saved on this device' : '';
    drawBar();
  }
  function drawBar() {
    var on = !!book && !$('shelf').hidden;
    $('bar').hidden = !on;
    if (on) { $('barTitle').textContent = book.title; $('barOpen').href = '#' + book.id; }
  }

  /* ---------- adding books ---------- */

  var AUDIO = /\.(mp3|m4b|m4a|mp4|aac|ogg|oga|opus|flac|wav)$/i, LOCKED = /\.(aax|aaxc|aa)$/i;
  var numeric = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
  function bare(name) { return name.replace(/\.[^.]+$/, '').replace(/_/g, ' ').trim(); }
  function stem(name) { return bare(name).replace(/[\s\-.(\[]*(part|pt|track|chapter|ch|cd|disc)?[\s\-.]*\d+[)\]]*$/i, '').trim(); }
  function tidy(t) {
    return t.replace(/[\s,\-:]*[(\[]?(unabridged|abridged)[)\]]?/ig, '')
      .replace(/[\s,\-:]*[(\[]?(disc|disk|cd)\s*\d+(\s*of\s*\d+)?[)\]]?\s*$/i, '').trim();
  }
  function same(t) { return t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ''); }
  function plain(t) { return t.length < 3 || /^(chapter|track|part|disc|cd|audio|side|untitled)?[\s\d\-.]*$/i.test(t); }

  function measure(file) {
    return new Promise(function (ok) {
      var a = new Audio(), u = URL.createObjectURL(file), timer;
      function end(v) { clearTimeout(timer); a.removeAttribute('src'); a.load(); URL.revokeObjectURL(u); ok(v); }
      a.preload = 'metadata';
      a.onloadedmetadata = function () { a.onerror = null; end(isFinite(a.duration) ? a.duration : 0); };
      a.onerror = function () { a.onerror = null; end(-1); };
      timer = setTimeout(function () { a.onerror = a.onloadedmetadata = null; end(0); }, 20000);
      a.src = u; a.load();
    });
  }
  async function shrink(blob) {
    try {
      var u = URL.createObjectURL(blob), i = new Image();
      i.src = u; await i.decode();
      var k = Math.min(1, 640 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      return c.toDataURL('image/jpeg', .86);
    } catch (e) { return ''; }
  }

  /* Decides which files belong together: same album tag, then same folder, then same file name. */
  function group(items) {
    var out = new Map(), loose = [];
    function put(key, title, it) {
      if (!out.has(key)) out.set(key, { title: title, items: [] });
      out.get(key).items.push(it);
    }
    items.forEach(function (it) {
      var album = tidy(it.tag.album || ''), folder = it.path.split('/').slice(0, -1)[0];
      if (album) put(same(album) || album, album, it);
      else if (/\.m4b$/i.test(it.file.name)) { var t = tidy(it.tag.title || stem(it.file.name) || bare(it.file.name)); put(same(t) || t, t, it); }
      else if (folder) put(same(folder) || folder, folder, it);
      else loose.push(it);
    });
    var counts = {}, rest = [];
    loose.forEach(function (it) { var s = same(stem(it.file.name)); counts[s] = (counts[s] || 0) + 1; });
    loose.forEach(function (it) {
      var s = stem(it.file.name);
      if (!plain(s) && counts[same(s)] > 1) put(same(s), s, it); else rest.push(it);
    });
    if (rest.length) {
      var t = rest.length === 1 ? tidy(rest[0].tag.title || stem(rest[0].file.name) || bare(rest[0].file.name)) : '';
      if (plain(t)) t = '';
      rest.forEach(function (it) { put(same(t), t || 'Untitled audiobook', it); });
    }
    return out;
  }
  function order(tracks) {
    var seen = new Set(tracks.map(function (t) { return t.disc + '/' + t.no; }));
    var tagged = seen.size === tracks.length && tracks.every(function (t) { return t.no; });
    return tracks.sort(function (a, b) {
      return tagged ? a.disc - b.disc || a.no - b.no : numeric.compare(a.path, b.path);
    });
  }

  async function addFiles(entries) {
    if (adding || !entries.length) return;
    var pictures = entries.filter(function (e) { return /\.(jpe?g|png|webp)$/i.test(e.file.name); });
    var sound = entries.filter(function (e) { return AUDIO.test(e.file.name) && e.file.size; });
    var locked = entries.filter(function (e) { return LOCKED.test(e.file.name); }).length;
    if (!sound.length) {
      note(locked ? 'That file is locked to the Audible app, so it can\u2019t play here. MP3, M4A and M4B files work.'
        : 'There\u2019s no audio in there. MP3, M4A and M4B files work.');
      return;
    }
    adding = true;
    document.body.classList.add('adding');
    var trouble = [], fresh = null, made = 0, repeats = 0;
    if (locked) trouble.push(locked + (locked === 1 ? ' file is' : ' files are') + ' locked to the Audible app and can\u2019t play here.');
    try {
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
      var est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
      var need = sound.reduce(function (n, e) { return n + e.file.size; }, 0);
      if (est && est.quota && need > est.quota - est.usage) {
        note('These need ' + gigabytes(need) + ', and this browser has room for ' + gigabytes(est.quota - est.usage) + '.');
        return;
      }
      for (var i = 0; i < sound.length; i++) {
        note('Reading ' + (i + 1) + ' of ' + sound.length, true);
        sound[i].tag = await window.readTags(sound[i].file);
      }
      var done = 0;
      for (var pair of group(sound)) {
        var g = pair[1];
        var old = pair[0] && books.find(function (b) { return b.match === pair[0]; });
        var b = old ? Object.assign({}, old, { tracks: old.tracks.slice() }) : {
          id: crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2),
          match: pair[0], title: g.title, author: '', cover: '', added: Date.now(), tracks: []
        };
        var written = [];
        try {
          for (var it of g.items) {
            note('Adding ' + (++done) + ' of ' + sound.length + ' \u00b7 ' + g.title, true);
            var f = it.file, tag = it.tag;
            if (b.tracks.some(function (t) { return t.file === f.name && t.size === f.size; })) { repeats++; continue; }
            // Phones refuse some honest files because of the name, so give each one its plain type.
            var type = /\.(m4b|m4a|mp4)$/i.test(f.name) ? 'audio/mp4' : /\.mp3$/i.test(f.name) ? 'audio/mpeg' : f.type;
            var blob = f.slice(0, f.size, type), dur = await measure(blob);
            if (dur < 0) { trouble.push('\u201c' + f.name + '\u201d won\u2019t play in this browser, so I left it out.'); continue; }
            var key = b.id + '/' + (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2));
            await ask('files', 'put', blob, key);
            written.push(key);
            b.tracks.push({ key: key, file: f.name, path: it.path, size: f.size, dur: dur, title: tag.title || '',
              disc: tag.disc || 0, no: tag.track || 0, chapters: tag.chapters || [] });
            if (!b.author) b.author = tag.artist || tag.albumArtist || '';
            if (!b.cover && tag.cover) b.cover = await shrink(tag.cover);
          }
          if (!written.length) continue;
          order(b.tracks);
          if (!b.cover && pictures.length) {
            var top = g.items[0].path.split('/').slice(0, -1).join('/');
            var pic = pictures.find(function (p) { return p.path.split('/').slice(0, -1).join('/') === top; });
            if (pic) b.cover = await shrink(pic.file);
          }
          await ask('books', 'put', b);
        } catch (e) {
          for (var k of written) await ask('files', 'delete', k).catch(function () {});
          throw e;
        }
        if (old) books[books.indexOf(old)] = b; else books.push(b);
        if (book && book.id === b.id) { book = b; track = placeIndex(b); chapters = flatten(b); }
        fresh = b; made++;
      }
      if (!made && repeats) trouble.push('You\u2019ve already got that one.');
      note(trouble.join(' '));
      drawShelf();
      if (made === 1 && fresh.title === 'Untitled audiobook') { location.hash = fresh.id; setTimeout(openEdit, 50); }
    } catch (e) {
      drawShelf();
      note(e && e.name === 'QuotaExceededError' ? 'There isn\u2019t enough room on this device. Delete a book you\u2019ve finished and try again.'
        : 'Something went wrong while saving that book. Please try adding it again.');
    } finally {
      adding = false;
      document.body.classList.remove('adding');
      $('pick').value = '';
    }
  }

  /* ---------- chapters ---------- */

  function flatten(b) {
    var out = [], titles = new Set(b.tracks.map(function (t) { return t.title; }));
    var useful = titles.size === b.tracks.length;
    b.tracks.forEach(function (t, i) {
      var marks = (t.chapters || []).filter(function (c) { return !t.dur || c.start < t.dur - .5; });
      if (marks.length > 1) {
        marks.forEach(function (c, k) {
          out.push({ track: i, start: k ? c.start : 0, end: k + 1 < marks.length ? marks[k + 1].start : t.dur, title: c.title || 'Chapter ' + (out.length + 1) });
        });
        return;
      }
      var name = useful && t.title && b.tracks.length > 1 ? t.title : bare(t.file);
      if (name.toLowerCase().indexOf(b.title.toLowerCase()) === 0) name = name.slice(b.title.length).replace(/^[\s\-.:,]+/, '');
      if (/^\d+$/.test(name)) name = 'Part ' + Number(name);
      out.push({ track: i, start: 0, end: t.dur, title: name || (b.tracks.length > 1 ? 'Part ' + (i + 1) : b.title) });
    });
    return out;
  }
  function now() { return wanted != null ? wanted : audio.currentTime || 0; }
  function chapterAt(t, s) {
    var n = 0;
    for (var i = 0; i < chapters.length; i++) if (chapters[i].track < t || (chapters[i].track === t && chapters[i].start <= s + .05)) n = i;
    return n;
  }
  function chapterEnd(c) { return c.end || (c.track === track && isFinite(audio.duration) ? audio.duration : 0) || 0; }

  /* ---------- playing ---------- */

  async function load(t, time, play) {
    var mine = ++loadId, b = book;
    track = t; wanted = time;
    audio.pause();
    // Asked for before the file arrives, or a phone forgets that the tap happened.
    var blob = await ask('files', 'get', b.tracks[t].key).catch(function () { return null; });
    if (mine !== loadId) return;
    if (!blob) { note('That file has gone missing from this device. Delete the book and add it again.'); return; }
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    audio.src = url;
    audio.load();
    speed();
    if (play) start();
    draw();
  }
  function start() {
    var p = audio.play();
    if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') note('Press play to carry on.'); });
  }
  function speed() {
    var r = Number($('speed').value) || 1;
    audio.defaultPlaybackRate = r; audio.playbackRate = r;
  }
  audio.addEventListener('loadedmetadata', function () {
    var t = book && book.tracks[track];
    if (t && isFinite(audio.duration) && Math.abs((t.dur || 0) - audio.duration) > 2) {
      t.dur = audio.duration; chapters = flatten(book); ask('books', 'put', book); drawChapters();
    }
    speed();
    if (wanted != null) audio.currentTime = Math.min(wanted, Math.max(0, (audio.duration || wanted) - .25));
    draw();
  });
  audio.addEventListener('seeked', function () {
    if (wanted != null && Math.abs(audio.currentTime - wanted) < 2) wanted = null;
    draw();
  });
  audio.addEventListener('canplay', function () {
    // Some phones ignore the first jump, so check it landed before trusting the time.
    if (wanted == null || audio.seeking) return;
    if (Math.abs(audio.currentTime - wanted) > 2 && wanted < audio.duration - 1) audio.currentTime = wanted;
    else wanted = null;
  });
  audio.addEventListener('timeupdate', function () {
    if (!book || wanted != null || audio.seeking) return;
    if (!audio.paused) {
      dirty = true;
      if (Date.now() - lastSave > 2000) save();
      if (sleep && Date.now() >= sleep) rest();
      else if (sleepChapter >= 0 && chapterAt(track, audio.currentTime) > sleepChapter) rest();
    }
    draw();
  });
  audio.addEventListener('play', function () {
    var p = places[book.id];
    if (p && p.done) p.done = false;
    dirty = true; draw();
  });
  audio.addEventListener('pause', function () { save(); draw(); });
  audio.addEventListener('ended', function () {
    if (track + 1 < book.tracks.length) {
      var stop = sleepChapter >= 0;
      dirty = true; load(track + 1, 0, !stop); save();
      if (stop) wake();
    } else { dirty = true; save(true); wake(); draw(); }
  });
  audio.addEventListener('error', function () {
    if (audio.getAttribute('src')) note('That file won\u2019t play in this browser.');
  });

  function save(done) {
    if (!book || !dirty) return;
    dirty = false; lastSave = Date.now();
    var p = places[book.id] = { id: book.id, track: book.tracks[track].key, time: now(), at: Date.now(),
      rate: Number($('speed').value) || 1, done: !!done };
    return ask('places', 'put', p).catch(function () { note('I couldn\u2019t save your place just now. This device may be full.'); });
  }
  function jump(t, time) {
    if (!book) return;
    var playing = !audio.paused;
    time = Math.max(0, time);
    dirty = true;
    if (places[book.id]) places[book.id].done = false;
    if (t !== track || !audio.getAttribute('src')) load(t, time, playing);
    else if (audio.readyState < 1) wanted = time;
    else { wanted = time; audio.currentTime = time; }
    if (sleepChapter >= 0) sleepChapter = chapterAt(t, time);
    save(); draw();
  }
  function skip(by) {
    if (!book) return;
    var t = track, time = now() + by;
    while (time < 0 && t > 0 && book.tracks[t - 1].dur) { t--; time += book.tracks[t].dur; }
    while (book.tracks[t].dur && time >= book.tracks[t].dur && t + 1 < book.tracks.length) { time -= book.tracks[t].dur; t++; }
    if (book.tracks[t].dur) time = Math.min(time, book.tracks[t].dur - .5);
    jump(t, time);
  }
  function toggle() {
    if (!book) return;
    if (!audio.paused) { audio.pause(); return; }
    var p = places[book.id];
    if (p && p.done) { p.done = false; load(0, 0, true); return; }
    start();
  }
  function step(by) {
    var c = chapterAt(track, now()), s = chapters[c];
    if (by < 0 && now() - s.start > 4) by = 0;
    var n = chapters[c + by];
    if (n) jump(n.track, n.start);
  }

  /* sleep timer */
  function wake() { sleep = null; sleepChapter = -1; $('sleep').value = '0'; }
  function rest() { audio.pause(); wake(); }
  $('sleep').addEventListener('change', function () {
    var v = this.value;
    sleep = v > 0 ? Date.now() + v * 60000 : null;
    sleepChapter = v === 'chapter' ? chapterAt(track, now()) : -1;
  });
  setInterval(function () { if (sleep && Date.now() >= sleep) rest(); }, 5000);

  /* ---------- player ---------- */

  var drawnChapter = -1;
  function draw() {
    document.body.classList.toggle('playing', !audio.paused);
    var label = audio.paused ? 'Play' : 'Pause';
    $('play').setAttribute('aria-label', label);
    $('barPlay').setAttribute('aria-label', label);
    if (!book) return;
    var i = chapterAt(track, now()), c = chapters[i], length = Math.max(.1, chapterEnd(c) - c.start), at = Math.min(length, Math.max(0, now() - c.start));
    if (!dragging) {
      $('seek').max = length; $('seek').value = at;
      paintSeek(at, length);
    }
    var b = book, before = 0;
    for (var k = 0; k < track; k++) before += b.tracks[k].dur || 0;
    var p = places[b.id];
    $('whole').textContent = p && p.done ? 'Finished' : spoken((total(b) - before - now()) / (Number($('speed').value) || 1)) + ' left in the book';
    if (i !== drawnChapter) {
      drawnChapter = i;
      $('chapter').textContent = c.title === b.title ? '' : c.title;
      [].forEach.call($('chapters').children, function (li, n) {
        var btn = li.firstChild;
        if (n === i) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
      });
      session();
    }
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = audio.paused ? 'paused' : 'playing';
      if (navigator.mediaSession.setPositionState && wanted == null) {
        try { navigator.mediaSession.setPositionState({ duration: length, position: at, playbackRate: audio.playbackRate || 1 }); } catch (e) {}
      }
    }
  }
  function paintSeek(at, length) {
    $('seek').style.setProperty('--p', at / length * 100 + '%');
    $('seek').setAttribute('aria-valuetext', clock(at) + ' of ' + clock(length));
    $('from').textContent = clock(at);
    $('to').textContent = '\u2212' + clock(length - at);
  }
  function drawChapters() {
    var list = $('chapters');
    list.textContent = '';
    chapters.forEach(function (c) {
      var li = el('li'), btn = el('button');
      btn.type = 'button';
      btn.append(el('span', '', c.title), el('time', '', clock(chapterEnd(c) - c.start)));
      btn.addEventListener('click', function () {
        jump(c.track, c.start);
        if (audio.paused) { if (audio.readyState && c.track === track && wanted != null && audio.getAttribute('src')) start(); else load(c.track, c.start, true); }
      });
      li.append(btn); list.append(li);
    });
    $('chapterBox').hidden = chapters.length < 2;
    document.body.classList.toggle('single', chapters.length < 2);
    drawnChapter = -1;
  }
  function drawBook() {
    $('art').textContent = '';
    $('art').append(cover(book));
    $('title').textContent = book.title;
    $('author').textContent = book.author;
    $('author').hidden = !book.author;
    drawChapters();
  }
  function session() {
    if (!('mediaSession' in navigator) || !window.MediaMetadata) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: chapters[Math.max(0, drawnChapter)].title, artist: book.author || '', album: book.title,
      artwork: book.cover ? [{ src: book.cover, sizes: '512x512', type: 'image/jpeg' }] : []
    });
  }
  if ('mediaSession' in navigator) {
    var on = { play: function () { if (audio.paused) toggle(); }, pause: function () { audio.pause(); },
      seekbackward: function () { skip(-15); }, seekforward: function () { skip(30); },
      previoustrack: function () { skip(-15); }, nexttrack: function () { skip(30); },
      seekto: function (d) { var c = chapters[chapterAt(track, now())]; jump(track, c.start + d.seekTime); } };
    Object.keys(on).forEach(function (k) { try { navigator.mediaSession.setActionHandler(k, on[k]); } catch (e) {} });
  }

  function openBook(b) {
    if (book && book.id === b.id) { drawBook(); draw(); return; }
    save();
    book = b; chapters = flatten(b); wake();
    var p = places[b.id];
    $('speed').value = String(p && p.rate || 1);
    drawBook();
    load(placeIndex(b), p ? p.time : 0, false);
  }
  function route() {
    var b = books.find(function (x) { return x.id === location.hash.slice(1); });
    $('shelf').hidden = !!b; $('player').hidden = !b;
    document.title = b ? b.title : 'Audiobooks';
    if (b) openBook(b); else drawShelf();
    drawBar();
    window.scrollTo(0, 0);
  }

  /* ---------- editing ---------- */

  var newCover = null;
  function openEdit() {
    newCover = null;
    $('editTitle').value = book.title; $('editAuthor').value = book.author; $('editCover').value = '';
    $('sure').hidden = true; $('remove').hidden = false;
    $('edit').showModal();
  }
  $('editOpen').addEventListener('click', openEdit);
  $('editClose').addEventListener('click', function () { $('edit').close(); });
  $('editForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    var pic = $('editCover').files[0];
    if (pic) newCover = await shrink(pic);
    book.title = $('editTitle').value.trim() || book.title;
    book.author = $('editAuthor').value.trim();
    if (newCover) book.cover = newCover;
    await ask('books', 'put', book);
    chapters = flatten(book); drawBook(); draw(); document.title = book.title;
    $('edit').close();
  });
  $('remove').addEventListener('click', function () { this.hidden = true; $('sure').hidden = false; $('keep').focus(); });
  $('keep').addEventListener('click', function () { $('sure').hidden = true; $('remove').hidden = false; });
  $('removeYes').addEventListener('click', async function () {
    var b = book;
    loadId++; dirty = false; audio.pause(); audio.removeAttribute('src'); audio.load();
    if (url) URL.revokeObjectURL(url);
    url = null; wanted = null; book = null;
    books = books.filter(function (x) { return x.id !== b.id; });
    delete places[b.id];
    await ask('books', 'delete', b.id); await ask('places', 'delete', b.id);
    for (var t of b.tracks) await ask('files', 'delete', t.key);
    $('edit').close();
    location.hash = '';
  });

  /* ---------- controls ---------- */

  $('play').addEventListener('click', toggle);
  $('barPlay').addEventListener('click', toggle);
  $('back').addEventListener('click', function () { skip(-15); });
  $('ahead').addEventListener('click', function () { skip(30); });
  $('speed').addEventListener('change', function () { speed(); dirty = true; save(); draw(); });
  $('seek').addEventListener('input', function () { dragging = true; paintSeek(Number(this.value), Number(this.max)); });
  $('seek').addEventListener('change', function () {
    dragging = false;
    var c = chapters[chapterAt(track, now())];
    jump(track, c.start + Math.min(Number(this.value), Math.max(0, this.max - .5)));
  });
  document.addEventListener('keydown', function (e) {
    if (!book || $('edit').open || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === ' ' && !/^(BUTTON|A)$/.test(e.target.tagName)) { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (e.shiftKey) step(-1); else skip(-15); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); if (e.shiftKey) step(1); else skip(30); }
  });

  [].forEach.call(document.querySelectorAll('[data-pick]'), function (b) { b.addEventListener('click', function () { if (!adding) $('pick').click(); }); });
  $('pick').addEventListener('change', function () {
    addFiles([].map.call(this.files, function (f) { return { file: f, path: f.webkitRelativePath || f.name }; }));
  });

  async function walk(entry, out) {
    if (entry.isFile) {
      var f = await new Promise(function (ok, no) { entry.file(ok, no); });
      if (f.name[0] !== '.') out.push({ file: f, path: entry.fullPath.replace(/^\//, '') });
    } else {
      var r = entry.createReader(), part;
      do {
        part = await new Promise(function (ok, no) { r.readEntries(ok, no); });
        for (var e of part) await walk(e, out);
      } while (part.length);
    }
  }
  var depth = 0;
  function hasFiles(e) { return e.dataTransfer && [].indexOf.call(e.dataTransfer.types, 'Files') >= 0; }
  document.addEventListener('dragenter', function (e) { if (hasFiles(e)) { depth++; document.body.classList.add('drop'); } });
  document.addEventListener('dragleave', function (e) { if (hasFiles(e) && --depth <= 0) { depth = 0; document.body.classList.remove('drop'); } });
  document.addEventListener('dragover', function (e) { if (hasFiles(e)) e.preventDefault(); });
  document.addEventListener('drop', async function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault(); depth = 0; document.body.classList.remove('drop');
    var entries = [].map.call(e.dataTransfer.items, function (i) { return i.webkitGetAsEntry && i.webkitGetAsEntry(); }).filter(Boolean);
    var plainFiles = [].map.call(e.dataTransfer.files, function (f) { return { file: f, path: f.name }; }), out = [];
    try { for (var n of entries) await walk(n, out); } catch (x) { out = []; }
    location.hash = '';
    addFiles(out.length ? out : plainFiles);
  });

  document.addEventListener('visibilitychange', async function () {
    if (document.hidden) { save(); return; }
    // Another tab may have moved on, so pick up its place if this one is just sitting here.
    if (book && audio.paused && !dirty) {
      var b = book, p = await ask('places', 'get', b.id).catch(function () { return null; });
      if (p && book === b && audio.paused && p.at > ((places[b.id] || {}).at || 0)) {
        places[b.id] = p; $('speed').value = String(p.rate || 1); load(placeIndex(b), p.time, false);
      }
    }
  });
  window.addEventListener('pagehide', function () { save(); });
  window.addEventListener('beforeunload', function (e) { if (adding) e.preventDefault(); });
  window.addEventListener('hashchange', route);

  var apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  $('phone').hidden = !apple || navigator.standalone === true;

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});

  Promise.all([ask('books', 'getAll'), ask('places', 'getAll')]).then(function (r) {
    books = r[0];
    r[1].forEach(function (p) { places[p.id] = p; });
    route();
  }).catch(function () {
    $('shelf').hidden = false;
    note('This browser won\u2019t let the page save files. If you\u2019re in a private window, open it in a normal one.', true);
  });
})();
