(function(){
'use strict';
var L=LECTURES,P=LIVES,E=EVENTS,$=function(s,r){return(r||document).querySelector(s)},main=$('main'),still=matchMedia('(prefers-reduced-motion:reduce)');
var ERAS=[
{id:'kings',name:'The kings',d:'753 to 509 BC',hue:['#632f73','#542463','#733c85'],acc:'#4f2445',a:'Huts on a hill, a wolf, and seven men whose names may be all that’s true about them.'},
{id:'republic',name:'The Republic',d:'509 to 27 BC',hue:['#a2352a','#8f2a20','#b34334'],acc:'#8a2a20',a:'A people without a king take Italy, then the sea, then the world, and then each other.'},
{id:'empire',name:'The Empire',d:'27 BC to AD 192',hue:['#1a3f80','#123066','#2650a0'],acc:'#123066',a:'One man at the centre, for better and for worse. And a million lives around him that nobody wrote down.'},
{id:'late',name:'The late Empire',d:'AD 193 to 476',hue:['#17696b','#0f565a','#1f7f80'],acc:'#0f565a',a:'It breaks, and mends, and changes its gods, and goes out so slowly that hardly anyone sees it.'},
{id:'after',name:'Afterwards',d:'AD 476 to tonight',hue:['#632f55'],acc:'#4f2445',a:'What was left when the lights went down, and where it is now.'}];
var SAY=[['The world is change. Life is what our thoughts make of it.','Marcus Aurelius, Meditations, book 4'],
['Very soon you will be ashes, or bare bones: a name, or not even a name.','Marcus Aurelius, Meditations, book 5'],
['What does no good to the hive does no good to the bee.','Marcus Aurelius, Meditations, book 6'],
['The best revenge is not to become like the one who hurt you.','Marcus Aurelius, Meditations, book 6'],
['Look well into yourself. There is a spring there that will always flow, if you will always dig.','Marcus Aurelius, Meditations, book 7'],
['Do every act of your life as if it were the last.','Marcus Aurelius, Meditations, book 2']];
var KEY='tessera.v1',S={font:'inscription',step:1,paper:'day',read:[],at:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}if(S.paper==='parchment')S.paper='plaster';
function keep(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function dress(){var r=document.documentElement;r.dataset.font=S.font;r.dataset.paper=S.paper;r.style.setProperty('--step',S.step);
 document.querySelectorAll('.panel [data-k]').forEach(function(b){b.setAttribute('aria-pressed',String(S[b.dataset.k])===b.dataset.v)})}
function by(a,id){return a.find(function(x){return x.id===id})}
function era(id){return by(ERAS,id)}
function yr(y){return y<0?-y+' BC':'AD '+y}
function sm(n){return 'img/'+n+'-s.webp'} function lg(n){return 'img/'+n+'.webp'}
function img(n,alt,lazy){return '<img src="'+sm(n)+'" alt="'+alt+'"'+(lazy===false?'':' loading="lazy"')+' decoding="async">'}
var Y={wolf:'35%',gaul:'10%',forum:'30%','real-gladiators':'40%','real-doves':'50%',aeneas:'10%'};
function yv(n){return n.indexOf('em-')===0?'50%':(Y[n]||'16%')}
function prose(t){return t.split(/\n\n+/).map(function(b){if(b.slice(0,3)==='## ')return'<h2>'+b.slice(3)+'</h2>';if(b.slice(0,2)==='> '){var q=b.slice(2).split(' | ');return'<blockquote>'+q[0]+'<cite>'+q[1]+'</cite></blockquote>'}if(b.slice(0,3)==='!! '){var m=b.slice(3).split(' | ');return'<figure'+(/^(fr-|aeneas|commodus)/.test(m[0])?' class="tall"':'')+'><img src="'+lg(m[0])+'" alt="" loading="lazy"><figcaption>'+m[1]+'</figcaption></figure>'}return'<p>'+b+'</p>'}).join('')}
function mins(t){return Math.max(1,Math.round(t.split(/\s+/).length/200))}
function card(l,k){var t='<h3 class="'+(S.read.indexOf(l.id)>=0?'read':'')+'">'+l.title+'</h3><p class="d">'+l.dates+'</p>'+'<p class="l">'+l.lede+'</p>';return'<a class="card '+k+'" href="#/lecture/'+l.id+'"><div class="pic" style="--y:'+yv(l.img)+'">'+img(l.img,'')+'</div>'+(k==='big'?'<div>'+t+'</div>':t)+'</a>'}
function room(t){return'<div class="f-garland"></div><section class="room wallred"><div class="wrap">'+t+'<div class="wall">'+P.map(life).join('')+'</div></div></section><div class="dado"></div>'}
function life(p){return'<a class="life" href="#/life/'+p.id+'"><div class="pic" style="--y:'+yv(p.img)+'">'+img(p.img,'')+'</div><h3>'+p.name+'</h3><p class="d">'+p.role+'</p></a>'}
/* pages */
function home(){
 var at=S.at&&by(L,S.at),h='<section class="hero"><canvas aria-hidden="true"></canvas><div class="glint"></div><div class="t"><h1>Rome, one small stone at a time</h1><p>Twelve centuries, told in nineteen lectures and eighteen lives. From a hut on a hill to a message among the stars.</p><a class="btn" href="#/lecture/'+(at?at.id:L[0].id)+'">'+(at&&at!==L[0]?'Carry on: '+at.title:'Begin with the first stone')+'</a></div></section><div class="strip"></div>';
 h+='<div class="plaster"><section class="intro wrap"><p>Kneel on a Roman floor and you’ll see only stones: a blue one, a white one, a red. Each was cut by hand and pressed into wet plaster by someone whose name is lost.</p><p>Stand up, and take a few steps back. There’s a ship. There’s a face. It was there all along.</p><p>Now look up. The walls were painted while the plaster was still wet, so the colour became part of the stone. Two thousand years later, some of it is as bright as the day it dried.</p></section></div><div class="f-scroll"></div>';
 h+='<section class="floor wrap" style="padding-top:clamp(70px,8vw,120px)"><h2>1,229 stones, one for each year</h2><p class="sub">Purple for the kings, red for the Republic, blue for the Empire at its height, green for its last three centuries. The gold ones are years that people never forgot. Touch any stone.</p><canvas id="years" tabindex="0" role="slider" aria-label="Year" aria-valuemin="-753" aria-valuemax="476"></canvas><div class="year" id="year"></div></section><div class="strip m"></div>';
 ERAS.forEach(function(e,i){var ls=L.filter(function(l){return l.era===e.id}),rest=ls.length-1,odd=rest%3;
  h+='<section class="sec" id="'+e.id+'"><div class="wrap"><h2>'+e.name+'</h2><p class="about">'+e.d+'. '+e.a+'</p><div class="grid">'+ls.map(function(l,j){return card(l,ls.length===2?'half':j===0?'big':(odd===2&&j>rest-2)||(odd===1&&(rest===1?0:j>rest-4))||rest===2?'half':'')}).join('')+'</div></div></section>';
  if(e.id==='kings')h+='<div class="f-key"></div>';if(e.id==='republic')h+='<div class="strip w"></div>';if(e.id==='late')h+='<div class="f-key"></div>';
  if(e.id==='empire'){var d=SAY[Math.floor(Date.now()/864e5)%SAY.length];h+='<section class="say"><div class="wrap"><blockquote>'+d[0]+'</blockquote><p>'+d[1]+'</p></div></section>'}});
 h+=room('<h2>Eighteen lives</h2><p class="about">Generals and poets, a slave who said no, two queens, and a man who sailed towards a volcano.</p>');
 main.innerHTML=h;hero();years()}
function top(o,d,acc,txt,more){var wide=/^(wolf|gaul|forum|real-)/.test(o.img);
 return'<header class="top'+(wide?' wide':'')+'" style="--accent:'+acc+'"><div class="shot"><img src="'+lg(o.img)+'" alt="'+o.cap.replace(/"/g,'&quot;')+'" style="object-position:50% '+yv(o.img)+'"></div>'+(o.wall?'<div class="painted paintline wall'+o.wall+'">':'')+'<div class="w"><h1>'+(o.title||o.name)+'</h1><p class="d">'+d+'</p><p class="l">'+txt+'</p>'+(more||'')+'</div>'+(o.wall?'</div>':'')+'</header><p class="cap">'+o.cap+'</p>'}
function know(f){return'<div class="f-scroll toptrim"></div><section class="know plaster"><div class="wrap"><h2>Worth knowing</h2><ul>'+f.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div></section><div class="dado"></div>'}
function text(b){var n=0,t=[],h=prose(b).replace(/<h2>(.*?)<\/h2>/g,function(m,x){n++;t.push(x);return'<h2 id="p'+n+'">'+x+'</h2>'});return'<div class="read3"><nav class="toc" aria-label="In this piece">'+t.map(function(x,i){return'<a href="#p'+(i+1)+'" data-p="p'+(i+1)+'">'+x+'</a>'}).join('')+'</nav><div class="text">'+h+'</div></div>'}
function left(k){var v=S.pos&&S.pos[k];return v>.04&&v<.97?'<button class="btn resume" data-go="'+v+'">Carry on where you left off</button>':''}
function lecture(id){var i=L.findIndex(function(l){return l.id===id}),l=L[i];if(!l)return home();var e=era(l.era),n=L[i+1],who=P.filter(function(p){return p.lec===id});S.at=id;keep();
 main.innerHTML='<article style="--accent:'+e.acc+'">'+top(l,l.dates+' · '+mins(l.body)+' minute read',e.acc,l.lede,left(id))+text(l.body)+know(l.facts)+'<section class="doubt"><h2>How sure are we?</h2><p>'+l.doubt+'</p></section>'+(who.length?'<section class="who wrap"><h2>'+(who.length>1?'People from this chapter':'Someone from this chapter')+'</h2><div class="wall">'+who.map(life).join('')+'</div></section>':'')+'</article>'+
 (n?'<a class="next" href="#/lecture/'+n.id+'"><div class="pic" style="--y:'+yv(n.img)+'">'+img(n.img,'')+'</div><div><p>Next lecture</p><h2>'+n.title+'</h2><p>'+n.dates+'</p></div></a>':'<a class="next" href="#/lives"><div class="pic" style="--y:16%">'+img('marcus','')+'</div><div><p>That’s the last lecture</p><h2>Now meet the people</h2><p>Eighteen lives</p></div></a>');
 reading=id;return l.title}
function person(id){var i=P.findIndex(function(l){return l.id===id}),p=P[i];if(!p)return home();var l=by(L,p.lec),e=era(l.era),n=P[(i+1)%P.length];
 main.innerHTML='<article style="--accent:'+e.acc+'">'+top(p,p.years+' · '+mins(p.body)+' minute read',e.acc,p.role,left(id))+text(p.body)+know(p.facts)+'</article><a class="back" href="#/lecture/'+l.id+'">Read the lecture: '+l.title+'</a><a class="next black" style="margin-top:44px" href="#/life/'+n.id+'"><div class="pic" style="--y:'+yv(n.img)+'">'+img(n.img,'')+'</div><div><p>Next life</p><h2>'+n.name+'</h2><p>'+n.role+'</p></div></a>';reading=id;return p.name}
function lectures(){main.innerHTML='<div class="head wrap"><h1>Nineteen lectures</h1><p>Read them in order, or start wherever you’re curious. A gold stone marks the ones you’ve finished.</p></div>'+ERAS.map(function(e){return'<section class="sec" style="padding-bottom:0"><div class="wrap"><h2>'+e.name+'</h2><p class="about">'+e.d+'</p><div class="grid">'+L.filter(function(l){return l.era===e.id}).map(function(l){return card(l,'')}).join('')+'</div></div></section>'}).join('');return'Lectures'}
function lives(){main.innerHTML=room('<h1 style="font-size:calc(clamp(42px,6vw,92px)*var(--hs))">Eighteen lives</h1><p class="about">Where a face has survived, or a good likeness, it’s painted here. Where none has, you’ll find a decorated wall instead.</p>');return'Lives'}
function goTo(v){var t=$('.text'),b=t.getBoundingClientRect();scrollTo(0,scrollY+b.top+b.height*v-innerHeight*.3)}
addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('[data-go],[data-p]');if(!g)return;e.preventDefault();e.stopPropagation();if(g.dataset.go)goTo(+g.dataset.go);else $('#'+g.dataset.p).scrollIntoView({behavior:still.matches?'auto':'smooth'})});
var K={all:'Everything',power:'Power',war:'War',build:'Building',idea:'Ideas',life:'Daily life'},kind='all';
function cent(y){var c=Math.ceil(Math.abs(y)/100),o=c+(c===1?'st':c===2?'nd':c===3?'rd':'th');return o+' century'+(y<0?' BC':' AD')}
function timeline(){
 main.innerHTML='<div class="head wrap"><h1>Timeline</h1><p>'+(E.length+AFTER.length)+' moments. Choose one to read the lecture it belongs to.</p><div class="filt">'+Object.keys(K).map(function(k){return'<button data-f="'+k+'" class="k-'+k+'" aria-pressed="'+(k===kind)+'">'+(k==='all'?'':'<i></i>')+K[k]+'</button>'}).join('')+'</div><div id="tl"></div></div>';main.firstChild.insertAdjacentHTML('beforebegin','<div class="f-garland"></div>');
 function draw(){var g=[],last='';E.concat(AFTER).forEach(function(e){if(kind!=='all'&&e[1]!==kind)return;var c=e[3]?cent(e[0]):'After the west';if(c!==last){g.push([c,[]]);last=c}g[g.length-1][1].push(e)});
  $('#tl').innerHTML=g.map(function(x){return'<section class="cent"><h2>'+x[0]+'</h2><div>'+x[1].map(function(e){return'<a class="ev k-'+e[1]+'" href="#/lecture/'+(e[3]||'never-ended')+'"><i></i><b>'+yr(e[0])+'</b><span>'+e[2]+'</span></a>'}).join('')+'</div></section>'}).join('')}
 draw();$('.filt').onclick=function(v){var b=v.target.closest('button');if(!b)return;kind=b.dataset.f;this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()};return'Timeline'}
function pictures(){main.innerHTML='<div class="head wrap"><h1>About the pictures</h1></div><div class="cred"><p>Two of the pictures here are real Roman mosaics: the gladiators, from the Galleria Borghese, and the doves, from Hadrian’s villa. The rest were laid for this site by computer, from photographs, following the way Roman craftsmen worked. Rows of stones follow the outline of a figure, then spread outwards.</p><p style="margin-top:1em">The busts of the emperors and of Numa are modern imaginings in marble, based on ancient portraits and descriptions, and not photographs of ancient statues. The round floors are new designs in an old style.</p><p style="margin-top:1em">The wall paintings were made in the same way. Ancient marble was often painted, so the busts here have been given back some colour, on a wall of Pompeian red, ochre, blue or black. The clothes and colours are guesses. The garlands, candelabra and borders are new, in the manner of Roman houses of the first century.</p><ul style="margin-top:1.4em">'+CREDITS.map(function(c){return'<li>'+c+'</li>'}).join('')+'</ul></div>';return'About the pictures'}
/* the opening mosaic, laid stone by stone */
var T,run=0;
function tiles(){if(T)return T;var b=atob(HERO.d),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return T=new Int16Array(u.buffer)}
var laid=false;
function hero(){var sec=$('.hero'),c=$('canvas',sec),x=c.getContext('2d'),t=tiles(),n=HERO.n,me=++run,W,H,s,ox,oy;
 function size(){var d=Math.min(devicePixelRatio||1,2);W=sec.clientWidth;H=sec.clientHeight;c.width=W*d;c.height=H*d;
  if(W<=760){s=W/1080;ox=-1095*s;oy=-10*s}else{s=Math.max(W/2200,H/1226);ox=W-2200*s;oy=0}
  x.setTransform(d*s,0,0,d*s,d*ox,d*oy);x.fillStyle='#0a1b3e';x.fillRect(-ox/s,-oy/s,W/s,H/s)}
 function lay(a,b){for(var i=a;i<b;i++){var k=i*8,px=t[k],py=t[k+1];if(px*s+ox<-20||px*s+ox>W+20||py*s+oy>H+20)continue;var th=t[k+2]/1000,p=t[k+3]/20,q=t[k+4]/20,co=Math.cos(th),si=Math.sin(th),ax=p*co,ay=p*si,bx=-q*si,by=q*co;
  x.fillStyle='rgb('+t[k+5]+','+t[k+6]+','+t[k+7]+')';x.beginPath();x.moveTo(px-ax-bx,py-ay-by);x.lineTo(px+ax-bx,py+ay-by);x.lineTo(px+ax+bx,py+ay+by);x.lineTo(px-ax+bx,py-ay+by);x.fill()}}
 size();
 if(laid||still.matches||document.hidden){lay(0,n)}else{laid=true;var i=0,t0=performance.now();(function f(now){if(me!==run||!c.isConnected)return;var u=Math.min((now-t0)/3600,1),z=Math.round(n*(u<.5?2*u*u:1-Math.pow(2-2*u,2)/2));lay(i,z);i=Math.max(i,z);done=u>=1;if(!done)requestAnimationFrame(f)})(t0)}
 var done=true,rw=W,to;onresize=function(){clearTimeout(to);to=setTimeout(function(){if(!c.isConnected){return}if(sec.clientWidth!==rw||sec.clientHeight!==H){run++;rw=sec.clientWidth;size();lay(0,n)}if(floor)floor()},120)};
 var g=$('.glint');sec.onpointermove=function(e){if(e.pointerType==='touch')return;var r=sec.getBoundingClientRect();g.style.opacity=1;g.style.transform='translate('+(e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px)'};sec.onpointerleave=function(){g.style.opacity=0}}
/* the floor of years */
var floor;
function years(){var c=$('#years'),x=c.getContext('2d'),A=[],ev={},cur=-44,cols,cell,rows;for(var y=-753;y<=476;y++)if(y!==0)A.push(y);
 E.forEach(function(e){(ev[e[0]]=ev[e[0]]||[]).push(e)});
 function r(i){var v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)}
 function lec(y){var l=L[0];L.forEach(function(k){if(k.id!=='a-day'&&k.from<=y)l=k});return l}
 function hue(y){return(y<-509?ERAS[0]:y<-27?ERAS[1]:y<193?ERAS[2]:ERAS[3]).hue}
 function one(i){var y=A[i],cx=(i%cols+.5)*cell,cy=(Math.floor(i/cols)+.5)*cell,h=hue(y),a=(r(i)-.5)*.09,z=cell/2-Math.max(.7,cell*.045);x.save();x.translate(cx,cy);x.fillStyle='#2a2522';x.fillRect(-cell/2,-cell/2,cell,cell);x.rotate(a*.6);x.fillStyle=ev[y]?['#e9b43f','#f2c65c','#dca22e'][Math.floor(r(i+9)*3)]:h[Math.floor(r(i+5)*h.length)];x.fillRect(-z,-z,z*2,z*2);x.fillStyle='#ffffff2e';x.fillRect(-z,-z,z*2,Math.max(1,cell*.07));x.fillStyle='#00000030';x.fillRect(-z,z-Math.max(1,cell*.07),z*2,Math.max(1,cell*.07));if(y===cur){x.lineWidth=Math.max(2.5,cell*.14);x.strokeStyle='#fff';x.strokeRect(-z+1,-z+1,z*2-2,z*2-2)}x.restore()}
 floor=function(){if(!c.isConnected)return;var w=c.clientWidth,d=Math.min(devicePixelRatio||1,2);cols=w<560?24:w<900?40:w<1300?60:72;cell=w/cols;rows=Math.ceil(A.length/cols);c.style.height=rows*cell+'px';c.width=w*d;c.height=rows*cell*d;x.setTransform(d,0,0,d,0,0);
  for(var i=0;i<A.length;i++)one(i);for(i=A.length;i<rows*cols;i++){x.fillStyle='#2a2522';x.fillRect((i%cols)*cell,Math.floor(i/cols)*cell,cell,cell);x.fillStyle=['#efe6d2','#f6efdf','#e6dbc2'][Math.floor(r(i)*3)];x.fillRect((i%cols)*cell+1,Math.floor(i/cols)*cell+1,cell-2,cell-2)}};
 function say(){var e=ev[cur],l,t;if(e){t=e.map(function(q){return q[2]}).join(' ');l=by(L,e[0][3])}else{l=lec(cur);var p=E.filter(function(q){return q[0]<cur}).pop();t='A quiet stone. '+(p?(cur-p[0]-(p[0]<0&&cur>0?1:0))+(cur-p[0]===1?' year':' years')+' since: '+p[2].charAt(0).toLowerCase().replace(/[a-z]/,p[2].charAt(0))+p[2].slice(1):'')}
  $('#year').innerHTML='<b>'+yr(cur)+'</b><p>'+t+'</p><a href="#/lecture/'+l.id+'">'+l.title+'</a>';c.setAttribute('aria-valuenow',cur);c.setAttribute('aria-valuetext',yr(cur)+'. '+t)}
 function pick(i){if(i<0||i>=A.length||A[i]===cur)return;var o=A.indexOf(cur);cur=A[i];one(o);one(i);say()}
 function at(e){var b=c.getBoundingClientRect();pick(Math.floor((e.clientY-b.top)/cell)*cols+Math.min(cols-1,Math.floor((e.clientX-b.left)/cell)))}
 c.onclick=at;c.onpointermove=function(e){if(e.pointerType!=='touch')at(e)};
 c.onkeydown=function(e){var i=A.indexOf(cur),k={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols}[e.key];if(k){e.preventDefault();pick(i+k)}else if(e.key==='Enter')$('#year a').click()};
 floor();say()}
/* moving about */
var reading=null,pos={},here=location.hash;
function go(){pos[here]=scrollY;here=location.hash;run++;reading=null;lastOn=null;var h=here.split('/'),r=h[1]||'',t;
 t=r==='lecture'?lecture(h[2]):r==='life'?person(h[2]):r==='lectures'?lectures():r==='lives'?lives():r==='timeline'?timeline():r==='pictures'?pictures():home();
 document.title=(t?t+' · ':'')+'Tessera, the story of Rome';
 document.querySelectorAll('.bar nav a').forEach(function(a){var k=a.getAttribute('href').slice(2);if(k===r||(k==='lectures'&&r==='lecture')||(k==='lives'&&r==='life'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 scrollTo(0,back?pos[here]||0:0);back=false;panel.hidden=true;$('.aa').setAttribute('aria-expanded','false');bar();if(started)main.focus({preventScroll:true});started=true}
var back=false,started=false,bari=$('.prog i');if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('popstate',function(){back=!click;click=false});var click=false;addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#/"]');if(a){click=true;setTimeout(function(){click=false},300)}},true);
addEventListener('hashchange',go);
function bar(){if(!reading){bari.style.transform='';return}var t=$('.text');if(!t)return;var b=t.getBoundingClientRect(),v=Math.min(1,Math.max(0,(innerHeight*.75-b.top)/b.height));bari.style.transform='translateX('+(v*100-100)+'%)';var on;document.querySelectorAll('.text h2').forEach(function(h){if(h.getBoundingClientRect().top<innerHeight*.4)on=h.id});if(on!==lastOn){lastOn=on;document.querySelectorAll('.toc a').forEach(function(a){a.classList.toggle('on',a.dataset.p===on)})}
 if(b.top<innerHeight*.2){var f=Math.max(0,(innerHeight*.3-b.top)/b.height);S.pos=S.pos||{};if(Math.abs((S.pos[reading]||0)-f)>.004){S.pos[reading]=+f.toFixed(3);clearTimeout(st);st=setTimeout(keep,400)}}
 if(v>=1&&L.some(function(l){return l.id===reading})&&S.read.indexOf(reading)<0){S.read.push(reading);var i=L.findIndex(function(l){return l.id===reading});if(L[i+1])S.at=L[i+1].id;keep()}}
var tick,lastOn,st;addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(function(){tick=0;bar()})},{passive:true});
/* reading panel */
var panel=$('.panel'),aa=$('.aa');
aa.onclick=function(){panel.hidden=!panel.hidden;aa.setAttribute('aria-expanded',String(!panel.hidden))};
panel.onclick=function(e){var b=e.target.closest('[data-k]');if(!b)return;S[b.dataset.k]=b.dataset.k==='step'?+b.dataset.v:b.dataset.v;keep();dress();bar();setTimeout(function(){if(floor)floor()},60)};
addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;aa.setAttribute('aria-expanded','false');aa.focus()}});
addEventListener('pointerdown',function(e){if(!panel.hidden&&!panel.contains(e.target)&&!aa.contains(e.target)){panel.hidden=true;aa.setAttribute('aria-expanded','false')}});
dress();go();
})();
