function vdust(){var img=document.querySelector('header .logo img');if(!img)return;var r=img.getBoundingClientRect(),c=document.createElement('canvas'),d=Math.min(2,devicePixelRatio||1),W=innerWidth,H=Math.min(innerHeight,220);
 c.id='vdust';c.width=W*d;c.height=H*d;c.style.width=W+'px';c.style.height=H+'px';document.body.appendChild(c);var x=c.getContext('2d');x.scale(d,d);
 var cols=['#D9B77A','#C9A063','#E8D3A5','#A8854E','#BFA27A'],P=[],ox=r.left+r.width*0.12,oy=r.top+r.height*0.85;
 for(var i=0;i<70;i++){var a=Math.PI*(0.8+Math.random()*0.55),v=1.5+Math.random()*4.5;P.push({x:ox+Math.random()*r.width*0.35,y:oy-Math.random()*6,vx:Math.cos(a)*v-1.2,vy:-Math.abs(Math.sin(a))*v*0.9-Math.random(),s:0.8+Math.random()*2.4,c:cols[i%5],l:1})}
 var t0=performance.now();(function f(ts){var t=(ts-t0)/900;x.clearRect(0,0,W,H);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=0.12;p.vx*=0.97;p.l=Math.max(0,1-t);x.globalAlpha=p.l*0.85;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.s*(1+t*0.6),0,6.283);x.fill()});
 x.globalAlpha=Math.max(0,0.25*(1-t));var g=x.createRadialGradient(ox,oy,2,ox,oy,70+t*60);g.addColorStop(0,'rgba(217,183,122,.55)');g.addColorStop(1,'rgba(217,183,122,0)');x.fillStyle=g;x.beginPath();x.arc(ox,oy,70+t*60,0,6.283);x.fill();
 if(t<1)requestAnimationFrame(f);else c.remove()})(t0)}

window.vgo=function(url){try{sessionStorage.setItem('vwarp','1')}catch(e){}location.href=url};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey)return;var h=a.getAttribute('href');if(!h||h.charAt(0)!=='/'||h.charAt(1)==='/'||h.indexOf('#')===0)return;try{sessionStorage.setItem('vwarp','1')}catch(x){}},true);
function vsweep(o){var H=document.documentElement,W=innerWidth,Ht=innerHeight,px=W/2,py=Ht,R=Math.ceil(Math.hypot(W/2,Ht)*1.1),L=Math.ceil(R*1.04),D=o.D||900,EZ='cubic-bezier(.62,0,.32,1)';
 var f=document.createElement('div');f.id='vfog';f.className=o.cls||'';f.style.cssText='left:'+px+'px;top:'+(py-L)+'px;width:'+L+'px;height:'+(2*L)+'px;transform-origin:0 '+L+'px;transform:rotate(-90deg)';
 var inr=document.createElement('div');inr.className='vfog-in';inr.style.cssText='left:'+(-px)+'px;top:'+(L-py)+'px;width:'+W+'px;height:'+Ht+'px;transform-origin:'+px+'px '+py+'px;transform:rotate(90deg)';
 if(o.content)inr.appendChild(o.content);f.appendChild(inr);document.body.appendChild(f);
 o.before&&o.before();
 var w=document.createElement('div');w.id='vwipe';w.innerHTML='<div class="vw-arm vw-real" style="height:'+R+'px;transform:rotate(-90deg)"><i class="vw-sheen"></i></div><b class="vw-pivot"></b><i class="vw-spark">✦</i>';document.body.appendChild(w);
 var arm=w.firstChild,go=function(){var opt={duration:D,easing:EZ,fill:'forwards'};
  var a1=arm.animate([{transform:'rotate(-90deg)'},{transform:'rotate(90deg)'}],opt);
  f.animate([{transform:'rotate(-90deg)'},{transform:'rotate(90deg)'}],opt);
  inr.animate([{transform:'rotate(90deg)'},{transform:'rotate(-90deg)'}],opt);
  a1.onfinish=function(){f.remove();o.done&&o.done();setTimeout(function(){w.remove()},650)}};
 if(o.delay){var tm=setTimeout(go,o.delay);o.skip&&o.skip(function(){clearTimeout(tm);D=480;go();o.skip=null})}else requestAnimationFrame(go);
 setTimeout(function(){f.remove();w.remove();o.done&&o.done()},D+(o.delay||0)+2500)}
function vclean(){var H=document.documentElement;if(!H.classList.contains('v-arrive'))return;
 vsweep({D:650,cls:'vfog-lite',before:function(){H.classList.add('v-fogjs')},done:function(){H.classList.remove('v-arrive','v-fogjs')}})}
vclean();
function vfirst(){var H=document.documentElement;if(!H.classList.contains('v-first'))return;try{localStorage.setItem('vroqo_seen','1')}catch(e){}
 var W=innerWidth,Ht=innerHeight,dpr=Math.min(2,devicePixelRatio||1);
 var c=document.createElement('div');c.className='vi-wrap';c.innerHTML='<canvas></canvas><div class="vi-card"><img src="/assets/vroqo-logo-trim.png" width="792" height="151" alt="VROQO"><p>Clear view. Every drive.</p></div>';
 var cv=c.firstChild,x=cv.getContext('2d');cv.width=W*dpr;cv.height=Ht*dpr;cv.style.width=W+'px';cv.style.height=Ht+'px';x.scale(dpr,dpr);
 var spr=[];[1.3,1.8,2.4,3.2,4.4].forEach(function(r){var s=document.createElement('canvas'),k=Math.ceil(r*2+4);s.width=s.height=k*dpr;var g=s.getContext('2d');g.scale(dpr,dpr);var cx=k/2,gr=g.createRadialGradient(cx-r*.35,cx-r*.4,r*.1,cx,cx,r);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.35,'rgba(255,255,255,.3)');gr.addColorStop(1,'rgba(255,255,255,.08)');g.fillStyle=gr;g.beginPath();g.arc(cx,cx,r,0,6.283);g.fill();g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=.6;g.stroke();spr.push({c:s,k:k})});
 var drops=[],T0=performance.now(),run=true;
 for(var i=0;i<130;i++){var q=Math.random();drops.push({x:Math.random()*W,land:Math.random()*Ht,t:Math.random()*1050,len:26+Math.random()*40,s:q<.12?4:q<.3?3:q<.55?2:q<.8?1:0,tr:Math.random()<.16,vy:0})}
 function rain(now){if(!run)return;var t=now-T0;x.clearRect(0,0,W,Ht);x.strokeStyle='rgba(230,240,255,.5)';x.lineWidth=1.1;x.beginPath();
  for(var i=0;i<drops.length;i++){var d=drops[i];if(t<d.t)continue;var ft=(t-d.t)/170;if(ft<1){var y=d.land*ft;x.moveTo(d.x,y-d.len);x.lineTo(d.x,y)}}x.stroke();
  for(i=0;i<drops.length;i++){d=drops[i];if(t<d.t||(t-d.t)<170)continue;if(d.tr){d.vy=Math.min(1.5,d.vy+.03);d.land+=d.vy}var sp=spr[d.s];x.drawImage(sp.c,d.x-sp.k/2,d.land-sp.k/2,sp.k,sp.k)}
  requestAnimationFrame(rain)}
 requestAnimationFrame(rain);
 var sk=document.createElement('button');sk.className='vi-skip';sk.type='button';sk.textContent='Skip';document.body.appendChild(sk);
 var skipFn=null;
 vsweep({D:1045,delay:1375,cls:'vfog-night',content:c,before:function(){H.classList.add('v-fogjs')},
  skip:function(fn){skipFn=fn},done:function(){run=false;H.classList.remove('v-first','v-fogjs');sk.remove()}});
 var onTap=function(){if(skipFn){var f=skipFn;skipFn=null;f()}};sk.addEventListener('click',onTap);document.getElementById('vfog').addEventListener('pointerdown',onTap);
 setTimeout(function(){run=false},1375)}
vfirst();
function varrive(){}

(function(){try{sessionStorage.removeItem('vwarp')}catch(e){}if(document.documentElement.classList.contains('v-intro')){var st=function(){setTimeout(vdust,430)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',st);else st()}})();
(function(){
var CARS=window.CARS||[],MM={"12":300,"14":350,"16":400,"17":425,"18":450,"19":475,"20":500,"21":525,"22":550,"24":600,"26":650};
var root=document.documentElement,body=document.body,curBrand=null;
var bg=document.createElement('div');bg.className='sheet-bg';
var sh=document.createElement('div');sh.className='sheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-label','Choose your car');
sh.innerHTML='<div class="grab"></div><div class="sh"><h3 class="serif">Choose your car</h3><button class="x" aria-label="Close">&times;</button></div><div class="search"><input type="search" placeholder="Type car name, e.g. Swift, Creta, Nexon" autocomplete="off"></div><div class="body"></div>';
body.appendChild(bg);body.appendChild(sh);
var inp=sh.querySelector('input'),list=sh.querySelector('.body');
var brands=[];CARS.forEach(function(c){if(brands.indexOf(c.b)<0)brands.push(c.b)});brands.sort();
function esc(s){return String(s).replace(/[&<>"]/g,function(x){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]})}
function sizeTxt(c){return c.single?c.d+'″ (single wiper)':c.d+'″ + '+c.p+'″'}
function opt(c,showBrand){return '<button class="opt" data-i="'+CARS.indexOf(c)+'">'+esc((showBrand?c.b+' ':'')+c.m)+'<span>'+sizeTxt(c)+'</span></button>'}
function showBrands(){sh.querySelector('h3').textContent='Step 1: Car company';list.innerHTML=brands.map(function(b){var n=CARS.filter(function(c){return c.b===b}).length;return '<button class="opt" data-b="'+esc(b)+'">'+esc(b)+'<span>'+n+' models &rsaquo;</span></button>'}).join('')}
function showModels(b){curBrand=b;sh.querySelector('h3').textContent='Step 2: '+b+' model';list.innerHTML='<button class="back">&larr; Change company</button>'+CARS.filter(function(c){return c.b===b}).map(function(c){return opt(c,false)}).join('')}
function search(q){q=q.trim().toLowerCase();if(!q){curBrand?showModels(curBrand):showBrands();return}
 var k=q.replace(/[^a-z0-9]/g,'');
 var r=CARS.filter(function(c){var s=(c.b+' '+c.m).toLowerCase();return s.indexOf(q)>=0||s.replace(/[^a-z0-9]/g,'').indexOf(k)>=0});
 list.innerHTML=r.length?r.map(function(c){return opt(c,true)}).join(''):'<p class="none">Car not found. Send us your car name on WhatsApp and we will tell you the right size.</p>'}
function open(brand){root.classList.add('open');inp.value='';if(brand)showModels(brand);else showBrands();setTimeout(function(){if(window.innerWidth>879)inp.focus()},250)}
function close(){root.classList.remove('open')}
bg.onclick=close;sh.querySelector('.x').onclick=close;
inp.oninput=function(){search(inp.value)};
list.onclick=function(e){var t=e.target.closest('button');if(!t)return;
 if(t.classList.contains('back')){curBrand=null;showBrands();return}
 if(t.dataset.b){showModels(t.dataset.b);setFld();return}
 if(t.dataset.i){choose(CARS[+t.dataset.i]);close()}};
document.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(e){e.preventDefault();open(null)}});
document.querySelectorAll('[data-brand]').forEach(function(b){b.onclick=function(e){e.preventDefault();open(b.dataset.brand)}});
var fb=document.getElementById('f-brand'),fm=document.getElementById('f-model');
if(fb)fb.onclick=function(){open(null)};
if(fm)fm.onclick=function(){open(curBrand)};
function setFld(c){if(fb&&curBrand){fb.textContent=curBrand;fb.style.color='var(--ink)';fb.style.fontWeight='600'}
 if(fm){if(c){fm.textContent=c.m;fm.style.color='var(--ink)';fm.style.fontWeight='600'}else{fm.textContent='Select model';fm.style.color='';fm.style.fontWeight=''}}}
function choose(c){curBrand=c.b;try{localStorage.setItem('vroqo_car',c.url)}catch(e){}
 if(window.VROQO_MODE==='car'){vgo(c.url,c.b.replace('Maruti Suzuki','Maruti')+' '+c.m);return}
 setFld(c);render(c,true)}
var R=document.getElementById('result'),bar=document.getElementById('buybar'),mc=document.getElementById('mycar'),fit=document.getElementById('fit');
function buyUrl(c){return 'https://www.amazon.in/dp/'+c.a}
function render(c,scroll){if(!R)return;
 var name=c.b+' '+c.m;
 var rows=c.single?'<tr><td>Front wiper (only one)</td><td>'+c.d+'″<small>'+MM[c.d]+' mm</small></td></tr>':'<tr><td>Driver side (right)</td><td>'+c.d+'″<small>'+MM[c.d]+' mm</small></td></tr><tr><td>Passenger side (left)</td><td>'+c.p+'″<small>'+MM[c.p]+' mm</small></td></tr>';
 var buy=c.a?'<div class="price"><b>'+(c.single?'₹558':'₹768')+'</b>'+(c.single?'<span style="color:var(--muted);font-size:13px">1 wiper</span>':'<s>₹1,398</s><em>45% off</em><span style="color:var(--muted);font-size:13px;width:100%">for both wipers</span>')+'</div><a class="btn block amz" href="'+buyUrl(c)+'" target="_blank" rel="noopener" aria-label="Buy on Amazon"><span class="amzb"><svg class="amzi" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#232F3E"/><text x="20" y="25" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="22" fill="#fff">a</text><path d="M9 28.5c7 4.2 15.5 4.3 22 .6" fill="none" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round"/><path d="M27.6 27.2l4 1.8-2.4 3.6" fill="none" stroke="#FF9900" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="amzt">Buy Now on Amazon</span><svg class="amzc" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a><div class="safe"><span><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Secure Amazon checkout</span><span><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>Amazon returns policy</span><span><svg viewBox="0 0 24 24"><path d="M1 6h13v10H1zM14 10h5l3 3v3h-8"/><circle cx="5.5" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg>Ships in 1–2 days</span></div>':'<p class="small">This car is coming soon. WhatsApp us and we will help you.</p>';
 R.innerHTML=(c.img?'<div class="ri"><img src="'+c.img+'" width="1600" height="1600" alt="VROQO wipers for '+esc(name)+'"></div>':'')+'<div class="rb"><div class="fit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>Perfect fit for your car</div><h3>'+esc(name)+'</h3><table class="spec">'+rows+'</table>'+buy+'</div>';
 R.classList.add('show');if(fit)fit.style.display='block';
 if(mc){mc.style.display='flex';mc.querySelector('b').textContent=name}
 if(bar&&c.a){bar.querySelector('b').textContent=name;bar.querySelector('span').textContent=(c.single?'₹558':'₹768 · 45% off');bar.querySelector('a').href=buyUrl(c);bar.classList.add('show')}
 if(scroll&&fit)fit.scrollIntoView({behavior:'smooth',block:'start'})}

if(window.VROQO_MODE==='car'){try{var cu=location.pathname;if(CARS.some(function(x){return x.url===cu}))localStorage.setItem('vroqo_car',cu)}catch(e){}}
if(window.VROQO_MODE==='car'&&bar&&bar.querySelector('a').getAttribute('href')!=='#'){var obs=document.getElementById('buy-main');if(obs&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){bar.classList.toggle('show',!e.isIntersecting)})}).observe(obs)}else bar.classList.add('show')}
})();
(function(){
var CARS=window.CARS||[],sb=document.getElementById('s-brand'),sm=document.getElementById('s-model'),go=document.getElementById('s-go');
if(!sb)return;
function fill(b){sm.innerHTML='<option value="">Model</option>'+CARS.filter(function(c){return c.b===b}).map(function(c){return '<option value="'+c.url+'">'+c.m.replace(/&/g,'&amp;')+'</option>'}).join('');sm.disabled=!b;go.disabled=true}
sb.onchange=function(){fill(sb.value);if(sb.value)setTimeout(function(){try{sm.focus();if(sm.showPicker)sm.showPicker()}catch(e){}},50)};
sm.onchange=function(){go.disabled=!sm.value;if(sm.value)vgo(sm.value,sm.options[sm.selectedIndex].text)};
go.onclick=function(){if(sm.value)vgo(sm.value,sm.options[sm.selectedIndex].text)};
sb.value='';fill('');try{var u=localStorage.getItem('vroqo_car');var c=CARS.filter(function(x){return x.url===u})[0];var rv=document.getElementById('recent');if(c&&rv){rv.innerHTML='Recently viewed: <a href="'+c.url+'">'+c.b.replace('Maruti Suzuki','Maruti')+' '+c.m+' &rarr;</a>';rv.style.display='block'}}catch(e){}
})();
(function(){if(!('IntersectionObserver' in window))return;var els=document.querySelectorAll('main section, .ticons, .lcard');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight)return;el.classList.add('rv');io.observe(el)})})();

document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey)return;var h=a.getAttribute('href')||'';if(/^\/cars\/[^#]+\/$/.test(h)){e.preventDefault();vgo(h,(a.querySelector('b,h3')||a).textContent.trim().split('\n')[0])}});
window.addEventListener('pageshow',function(e){if(e.persisted){document.querySelectorAll('#vwipe').forEach(function(w){w.remove()})}});
(function(){var h=document.querySelector('header');if(h){var f=function(){h.classList.toggle('scrolled',scrollY>8)};addEventListener('scroll',f,{passive:true});f()}
document.querySelectorAll('.gal').forEach(function(g){var t=g.querySelector('.gtrack'),d=g.querySelectorAll('.gdots i'),c=g.querySelector('.gcount');t.addEventListener('scroll',function(){var i=Math.round(t.scrollLeft/t.clientWidth);d.forEach(function(x,j){x.classList.toggle('on',j===i)});if(c)c.textContent=(i+1)+'/'+d.length},{passive:true})})})();
(function(){
/* hero tabs */
var tabs=document.querySelectorAll('.ptabs button');tabs.forEach(function(t){t.onclick=function(){tabs.forEach(function(x){x.classList.toggle('on',x===t)});document.querySelectorAll('.pick .pane').forEach(function(p){p.hidden=p.dataset.p!==t.dataset.t})}});
var MMx={"14":350,"16":400,"18":450,"19":475,"20":500,"21":525,"22":550,"24":600,"26":650};
function res(el,title,sub,price,asin,mrp){el.innerHTML='<div class="zcard"><div><b>'+title+'</b><span>'+sub+'</span></div><div class="zp"><b>'+price+'</b>'+(mrp?'<s>'+mrp+'</s>':'')+'</div></div><a class="btn block amz" href="https://www.amazon.in/dp/'+asin+'" target="_blank" rel="noopener" aria-label="Buy on Amazon"><span class="amzb"><svg class="amzi" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#232F3E"/><text x="20" y="25" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="22" fill="#fff">a</text><path d="M9 28.5c7 4.2 15.5 4.3 22 .6" fill="none" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round"/><path d="M27.6 27.2l4 1.8-2.4 3.6" fill="none" stroke="#FF9900" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="amzt">Buy Now on Amazon</span><svg class="amzc" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>'}
var zd=document.getElementById('z-d'),zp=document.getElementById('z-p'),zr=document.getElementById('z-res'),zh=zr?zr.innerHTML:'';
if(zd&&window.VSP){zd.value='';zd.onchange=function(){var d=zd.value;zp.innerHTML='<option value="">Passenger</option>'+VSP.filter(function(x){return x[0]===d}).sort(function(a,b){return b[1]-a[1]}).map(function(x){return '<option value="'+x[1]+'">'+x[1]+'″</option>'}).join('');zp.disabled=!d;zr.innerHTML=zh};
zp.onchange=function(){var m=VSP.filter(function(x){return x[0]===zd.value&&x[1]===zp.value})[0];if(!m){zr.innerHTML=zh;return}res(zr,zd.value+'″ + '+zp.value+'″ pair',MMx[zd.value]+' mm + '+MMx[zp.value]+' mm · Set of 2','₹768',m[2],'₹1,398')}}
var os=document.getElementById('o-s'),orr=document.getElementById('o-res'),oh=orr?orr.innerHTML:'';
if(os&&window.VSG){os.value='';os.onchange=function(){var a=VSG[os.value];if(!a){orr.innerHTML=oh;return}res(orr,os.value+'″ single wiper',MMx[os.value]+' mm · 1 blade','₹558',a,'₹699')}}
/* gallery thumbs */
document.querySelectorAll('.gal').forEach(function(g){var t=g.querySelector('.gtrack'),th=g.querySelectorAll('.gthumbs button');th.forEach(function(b,i){b.onclick=function(){t.scrollTo({left:i*t.clientWidth,behavior:'smooth'})}});t.addEventListener('scroll',function(){var i=Math.round(t.scrollLeft/t.clientWidth);th.forEach(function(b,j){b.classList.toggle('on',j===i)})},{passive:true})});
})();
