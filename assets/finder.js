/* picker/search -> the product photo on screen becomes the chosen car's photo, then glides into the car page */
window.vgo=function(url){try{sessionStorage.setItem('vwarp','1')}catch(e){}
 var gone=false,nav=function(){if(gone)return;gone=true;location.href=url};
 if(Date.now()-(window.__vcard||0)<200)return nav();
 document.querySelectorAll('[data-vt]').forEach(function(x){x.style.viewTransitionName='none';x.removeAttribute('data-vt')});
 var car=(window.CARS||[]).filter(function(c){return c.url===url})[0],im=null;
 document.querySelectorAll('.heroimg img,.hprod img').forEach(function(x){var r=x.getBoundingClientRect();if(r.width>0&&r.bottom>80&&r.top<innerHeight-40&&(!im||r.width>im.getBoundingClientRect().width))im=x});
 if(!car||!car.img||!im||!('onpagereveal' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return nav();
 var p=new Image();p.onload=function(){if(gone)return;if(!im.dataset.src0)im.dataset.src0=im.getAttribute('src');im.src=p.src;im.setAttribute('data-vt','1');im.style.viewTransitionName='carphoto';
  (im.decode?im.decode():Promise.resolve()).catch(function(){}).then(function(){requestAnimationFrame(function(){requestAnimationFrame(nav)})})};
 p.onerror=nav;p.src=car.img;setTimeout(nav,600)};
window.addEventListener('pageshow',function(e){if(e.persisted)setTimeout(function(){document.querySelectorAll('img[data-src0]').forEach(function(x){x.src=x.dataset.src0;x.removeAttribute('data-src0');x.removeAttribute('data-vt');x.style.viewTransitionName=''})},700)});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey)return;var h=a.getAttribute('href');if(!h||h.charAt(0)!=='/'||h.charAt(1)==='/'||h.indexOf('#')===0)return;try{sessionStorage.setItem('vwarp','1')}catch(x){}},true);
try{sessionStorage.removeItem('vwarp')}catch(e){}
/* photo glide: give the tapped card's photo the same transition name as the car page's main photo */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="/cars/"]');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey||!/^\/cars\/[^#]+\/$/.test(a.getAttribute('href')))return;
 var im=a.querySelector('img');if(!im||im.closest('.bmi'))return;document.querySelectorAll('.gtrack>:first-child,[data-vt]').forEach(function(x){x.style.viewTransitionName='none';x.removeAttribute('data-vt')});
 window.__vcard=Date.now();var t=im.closest('.wsw')||im;t.setAttribute('data-vt','1');t.style.viewTransitionName='carphoto'},true);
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
function fill(b){sm.innerHTML='<option value="">Select</option>'+CARS.filter(function(c){return c.b===b}).map(function(c){return '<option value="'+c.url+'">'+c.m.replace(/&/g,'&amp;')+'</option>'}).join('');sm.disabled=!b;go.disabled=true}
sb.onchange=function(){fill(sb.value);if(sb.value)setTimeout(function(){try{sm.focus();if(sm.showPicker)sm.showPicker()}catch(e){}},50)};
sm.onchange=function(){go.disabled=!sm.value;if(sm.value)vgo(sm.value,sm.options[sm.selectedIndex].text)};
go.onclick=function(){if(sm.value)vgo(sm.value,sm.options[sm.selectedIndex].text)};
sb.value='';fill('');try{var u=localStorage.getItem('vroqo_car');var c=CARS.filter(function(x){return x.url===u})[0];var rv=document.getElementById('recent');if(c&&rv){rv.innerHTML='<a href="'+c.url+'">'+(c.img?'<span class="bmi"><img src="'+c.img+'" width="1600" height="1600" alt=""></span>':'')+'<span class="rvt"><small>Recently viewed</small><b>'+c.b.replace('Maruti Suzuki','Maruti')+' '+c.m.replace(/&/g,'&amp;')+'</b></span><i aria-hidden="true">&rsaquo;</i></a>';rv.style.display='block'}}catch(e){}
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
if(zd&&window.VSP){zd.value='';zd.onchange=function(){var d=zd.value;zp.innerHTML='<option value="">Select</option>'+VSP.filter(function(x){return x[0]===d}).sort(function(a,b){return b[1]-a[1]}).map(function(x){return '<option value="'+x[1]+'">'+x[1]+'″</option>'}).join('');zp.disabled=!d;zr.innerHTML=zh};
zp.onchange=function(){var m=VSP.filter(function(x){return x[0]===zd.value&&x[1]===zp.value})[0];if(!m){zr.innerHTML=zh;return}res(zr,zd.value+'″ + '+zp.value+'″ pair',MMx[zd.value]+' mm + '+MMx[zp.value]+' mm · Set of 2','₹768',m[2],'₹1,398')}}
var os=document.getElementById('o-s'),orr=document.getElementById('o-res'),oh=orr?orr.innerHTML:'';
if(os&&window.VSG){os.value='';os.onchange=function(){var a=VSG[os.value];if(!a){orr.innerHTML=oh;return}res(orr,os.value+'″ single wiper',MMx[os.value]+' mm · 1 blade','₹558',a,'₹699')}}
/* gallery thumbs */
document.querySelectorAll('.gal').forEach(function(g){var t=g.querySelector('.gtrack'),th=g.querySelectorAll('.gthumbs button');th.forEach(function(b,i){b.onclick=function(){t.scrollTo({left:i*t.clientWidth,behavior:'smooth'})}});t.addEventListener('scroll',function(){var i=Math.round(t.scrollLeft/t.clientWidth);th.forEach(function(b,j){b.classList.toggle('on',j===i)})},{passive:true})});
})();

/* picker: step number -> green tick once chosen */
(function(){var up=function(){document.querySelectorAll('.sel.lb').forEach(function(l){var s=l.querySelector('select');l.classList.toggle('done',!!s.value);l.classList.toggle('off',s.disabled)})};
document.querySelectorAll('.sel.lb select').forEach(function(s){s.addEventListener('change',function(){setTimeout(up,0)})});window.addEventListener('pageshow',up);up()})();
