/* Reads the title, author, cover and chapters stored inside audiobook files.
   Only small slices are read, so a 1 GB book doesn't have to fit in memory. */
(function () {
  'use strict';

  var utf8 = new TextDecoder('utf-8'), latin = new TextDecoder('latin1');
  var utf16le = new TextDecoder('utf-16le'), utf16be = new TextDecoder('utf-16be');

  function slice(file, a, b) { return file.slice(a, b).arrayBuffer(); }
  function clean(s) { return (s || '').replace(/\0+/g, ' ').trim(); }

  /* ---------- MP4, M4A, M4B ---------- */

  function kids(dv, s, e) {
    var out = [];
    while (s + 8 <= e) {
      var size = dv.getUint32(s), head = 8;
      var type = String.fromCharCode(dv.getUint8(s + 4), dv.getUint8(s + 5), dv.getUint8(s + 6), dv.getUint8(s + 7));
      if (size === 1) { if (s + 16 > e) break; size = Number(dv.getBigUint64(s + 8)); head = 16; }
      if (size === 0) size = e - s;
      if (size < head || s + size > e) break;
      out.push({ type: type, s: s + head, e: s + size });
      s += size;
    }
    return out;
  }
  function find(dv, box, path) {
    for (var i = 0; box && i < path.length; i++) {
      box = kids(dv, box.s, box.e).filter(function (b) { return b.type === path[i]; })[0];
    }
    return box;
  }

  async function findMoov(file) {
    var off = 0;
    while (off + 8 <= file.size) {
      var dv = new DataView(await slice(file, off, off + 16));
      var size = dv.getUint32(0), type = latin.decode(new Uint8Array(dv.buffer, 4, 4));
      if (size === 1 && dv.byteLength === 16) size = Number(dv.getBigUint64(8));
      if (size === 0) size = file.size - off;
      if (size < 8) return null;
      if (type === 'moov') return size > 9e7 ? null : new DataView(await slice(file, off, off + size));
      off += size;
    }
    return null;
  }

  function trackInfo(dv, trak) {
    var tkhd = find(dv, trak, ['tkhd']), mdhd = find(dv, trak, ['mdia', 'mdhd']);
    if (!tkhd || !mdhd) return null;
    var chap = find(dv, trak, ['tref', 'chap']);
    return {
      id: dv.getUint32(tkhd.s + (dv.getUint8(tkhd.s) ? 20 : 12)),
      scale: dv.getUint32(mdhd.s + (dv.getUint8(mdhd.s) ? 20 : 12)),
      chap: chap && chap.e - chap.s >= 4 ? dv.getUint32(chap.s) : 0,
      stbl: find(dv, trak, ['mdia', 'minf', 'stbl'])
    };
  }

  /* QuickTime chapters: a text track whose samples are the chapter names. */
  async function textChapters(file, dv, t) {
    var stts = find(dv, t.stbl, ['stts']), stsz = find(dv, t.stbl, ['stsz']), stsc = find(dv, t.stbl, ['stsc']);
    var stco = find(dv, t.stbl, ['stco']), co64 = find(dv, t.stbl, ['co64']);
    if (!stts || !stsz || !stsc || !(stco || co64)) return [];
    var i, k, starts = [], time = 0, n = dv.getUint32(stts.s + 4);
    for (i = 0; i < n; i++) {
      var c = dv.getUint32(stts.s + 8 + i * 8), d = dv.getUint32(stts.s + 12 + i * 8);
      for (k = 0; k < c && starts.length < 5000; k++) { starts.push(time / t.scale); time += d; }
    }
    var fixed = dv.getUint32(stsz.s + 4), count = Math.min(dv.getUint32(stsz.s + 8), starts.length);
    var co = stco || co64, chunks = dv.getUint32(co.s + 4), runs = dv.getUint32(stsc.s + 4);
    var out = [], sample = 0, run = 0;
    for (i = 0; i < chunks && sample < count; i++) {
      while (run + 1 < runs && dv.getUint32(stsc.s + 8 + (run + 1) * 12) <= i + 1) run++;
      var per = dv.getUint32(stsc.s + 12 + run * 12);
      var off = stco ? dv.getUint32(co.s + 8 + i * 4) : Number(dv.getBigUint64(co.s + 8 + i * 8));
      for (k = 0; k < per && sample < count; k++, sample++) {
        var size = fixed || dv.getUint32(stsz.s + 12 + sample * 4);
        var b = new Uint8Array(await slice(file, off, off + Math.min(size, 2000)));
        off += size;
        if (b.length < 2) continue;
        var txt = b.subarray(2, 2 + (b[0] << 8 | b[1]));
        var name = txt[0] === 254 && txt[1] === 255 ? utf16be.decode(txt.subarray(2)) : utf8.decode(txt);
        out.push({ start: starts[sample], title: clean(name) });
      }
    }
    return out;
  }

  /* Nero chapters: a plain list, used when there's no text track. */
  function listChapters(dv, box) {
    var out = [], v = dv.getUint8(box.s), p = box.s + 4 + (v ? 4 : 0), n = dv.getUint8(p++);
    for (var i = 0; i < n && p + 9 <= box.e; i++) {
      var start = Number(dv.getBigUint64(p)) / 1e7, len = dv.getUint8(p + 8);
      out.push({ start: start, title: clean(utf8.decode(new Uint8Array(dv.buffer, p + 9, Math.min(len, box.e - p - 9)))) });
      p += 9 + len;
    }
    return out;
  }

  async function mp4(file) {
    var dv = await findMoov(file), tag = {};
    if (!dv) return tag;
    var moov = kids(dv, 0, dv.byteLength)[0];
    var meta = find(dv, moov, ['udta', 'meta']);
    if (meta) {
      var ilst = find(dv, { s: meta.s + 4, e: meta.e }, ['ilst']) || find(dv, meta, ['ilst']);
      (ilst ? kids(dv, ilst.s, ilst.e) : []).forEach(function (item) {
        var data = find(dv, item, ['data']);
        if (!data || data.e - data.s < 8) return;
        var bytes = new Uint8Array(dv.buffer, data.s + 8, data.e - data.s - 8);
        var type = item.type;
        if (type === '\u00a9nam') tag.title = clean(utf8.decode(bytes));
        else if (type === '\u00a9alb') tag.album = clean(utf8.decode(bytes));
        else if (type === '\u00a9ART') tag.artist = clean(utf8.decode(bytes));
        else if (type === 'aART') tag.albumArtist = clean(utf8.decode(bytes));
        else if (type === 'trkn' && bytes.length > 3) tag.track = bytes[2] << 8 | bytes[3];
        else if (type === 'disk' && bytes.length > 3) tag.disc = bytes[2] << 8 | bytes[3];
        else if (type === 'covr' && !tag.cover) tag.cover = new Blob([bytes]);
      });
    }
    var tracks = kids(dv, moov.s, moov.e).filter(function (b) { return b.type === 'trak'; })
      .map(function (b) { return trackInfo(dv, b); }).filter(Boolean);
    var ref = tracks.filter(function (t) { return t.chap; })[0];
    var text = ref && tracks.filter(function (t) { return t.id === ref.chap; })[0];
    if (text && text.stbl) { try { tag.chapters = await textChapters(file, dv, text); } catch (e) {} }
    if (!tag.chapters || !tag.chapters.length) {
      var chpl = find(dv, moov, ['udta', 'chpl']);
      if (chpl) { try { tag.chapters = listChapters(dv, chpl); } catch (e) {} }
    }
    return tag;
  }

  /* ---------- MP3 ---------- */

  function decode(enc, b) {
    if (enc === 1) return b[0] === 254 ? utf16be.decode(b.subarray(2)) : utf16le.decode(b[0] === 255 ? b.subarray(2) : b);
    return (enc === 2 ? utf16be : enc === 3 ? utf8 : latin).decode(b);
  }
  function safe(b, p) { return b[p] << 21 | b[p + 1] << 14 | b[p + 2] << 7 | b[p + 3]; }
  function big(b, p) { return (b[p] << 24 | b[p + 1] << 16 | b[p + 2] << 8 | b[p + 3]) >>> 0; }
  function afterZero(b, p, wide) {
    if (!wide) { while (p < b.length && b[p]) p++; return p + 1; }
    while (p + 1 < b.length && (b[p] || b[p + 1])) p += 2;
    return p + 2;
  }

  function frames(b, p, ver, each) {
    var head = ver === 2 ? 6 : 10;
    while (p + head <= b.length && b[p]) {
      var id = latin.decode(b.subarray(p, p + (ver === 2 ? 3 : 4)));
      var size = ver === 2 ? b[p + 3] << 16 | b[p + 4] << 8 | b[p + 5] : ver === 4 ? safe(b, p + 4) : big(b, p + 4);
      if (size <= 0 || p + head + size > b.length) break;
      var body = b.subarray(p + head, p + head + size);
      if (ver === 4 && b[p + 9] & 1) body = body.subarray(4);
      each(id, body);
      p += head + size;
    }
  }

  async function mp3(file) {
    var h = new Uint8Array(await slice(file, 0, 10)), tag = {};
    if (latin.decode(h.subarray(0, 3)) !== 'ID3') return tag;
    var ver = h[3], b = new Uint8Array(await slice(file, 10, 10 + Math.min(safe(h, 6), 4e7)));
    if (h[5] & 128) {
      var o = new Uint8Array(b.length), n = 0;
      for (var i = 0; i < b.length; i++) { o[n++] = b[i]; if (b[i] === 255 && b[i + 1] === 0) i++; }
      b = o.subarray(0, n);
    }
    var p = ver > 2 && h[5] & 64 ? (ver === 4 ? safe(b, 0) : big(b, 0) + 4) : 0;
    var names = { TIT2: 'title', TT2: 'title', TALB: 'album', TAL: 'album', TPE1: 'artist', TP1: 'artist',
      TPE2: 'albumArtist', TP2: 'albumArtist', TRCK: 'track', TRK: 'track', TPOS: 'disc', TPA: 'disc' };
    var chapters = [];
    frames(b, p, ver, function (id, d) {
      if (names[id]) tag[names[id]] = clean(decode(d[0], d.subarray(1)));
      else if ((id === 'APIC' || id === 'PIC') && !tag.cover) {
        var q = id === 'PIC' ? 4 : afterZero(d, 1, false);
        q = afterZero(d, q + 1, d[0] === 1 || d[0] === 2);
        tag.cover = new Blob([d.subarray(q)]);
      } else if (id === 'CHAP') {
        var s = afterZero(d, 0, false), c = { start: big(d, s) / 1000, title: '' };
        frames(d, s + 16, ver, function (sub, t) { if (sub === 'TIT2') c.title = clean(decode(t[0], t.subarray(1))); });
        chapters.push(c);
      }
    });
    tag.track = parseInt(tag.track, 10) || 0;
    tag.disc = parseInt(tag.disc, 10) || 0;
    if (chapters.length) tag.chapters = chapters.sort(function (x, y) { return x.start - y.start; });
    return tag;
  }

  window.readTags = async function (file) {
    try {
      var h = new Uint8Array(await slice(file, 0, 12));
      if (latin.decode(h.subarray(4, 8)) === 'ftyp') return await mp4(file);
      return await mp3(file);
    } catch (e) { return {}; }
  };
})();
