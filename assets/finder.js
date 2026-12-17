/* ===== go to a car page: the photo starts moving at once, the car page's own layout fades in around it,
   the real page loads behind and takes over in exactly the same position ===== */
window.vgo=function(url,label,src){try{sessionStorage.setItem('vwarp','1')}catch(e){}
 if(window.__vgo)return;
 var D=document,R=D.documentElement,car=(window.CARS||[]).filter(function(c){return c.url===url})[0],hd=D.querySelector('header'),tr=D.querySelector('.trust');
 if(!car||!hd||!D.body.animate||!window.Promise||!window.fetch||matchMedia('(prefers-reduced-motion:reduce)').matches){location.href=url;return}
 window.__vgo=1;var t0=performance.now();
 var esc=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')},name=car.b+' '+car.m,full=car.img||'/assets/m/gallery/vroqo-wiper-02-clear-view.jpg',low=car.img?car.img.replace('/assets/m/cars/','/assets/t/cars/'):'/assets/t/vroqo-wiper-02-clear-view.jpg';
 /* what is on screen now that can become the car's photo */
 var ok=function(x){if(!x)return 0;var r=x.getBoundingClientRect();return r.width>20&&r.bottom>90&&r.top<innerHeight-40&&r.right>20&&r.left<innerWidth-20?r.width:0};
 if(!ok(src)){src=null;if(!R.classList.contains('open')&&!D.querySelector('.cbox.open'))D.querySelectorAll('.heroimg img,.hprod img').forEach(function(x){if(ok(x)>ok(src))src=x})}
 if(!car.img)src=null;
 var pic=function(u){var im='<img src="'+u+'" width="1600" height="1600" alt="">';return car.img&&car.ws?'<span class="wsw" style="--wx:'+car.ws[0]+'%;--wy:'+car.ws[1]+'%">'+im+'<i class="wsm">VROQO</i></span>':im};
 var tick='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>';
 var o=D.createElement('div');o.id='vgo';o.setAttribute('aria-hidden','true');
 o.innerHTML='<div class="vgo-in">'+(tr?tr.outerHTML:'')+'<div class="lhero"><div class="wrap"><div class="crumbs"><a>Home</a> / <a>All cars</a> / '+esc(car.b)+'</div><h1>Wipers for '+esc(name)+'</h1><div class="lrow"><p class="lsub">'+tick+' Exact fit · '+car.d+(car.single?'″ single wiper':'″ + '+car.p+'″')+'</p><button type="button" class="chg" tabindex="-1"><svg viewBox="0 0 24 24"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>Wrong car? Change</button></div><div class="lcard"><div class="limg gal"><div class="gtrack">'+pic(low)+'</div><div class="gthumbs"></div></div><div class="lbody"></div></div></div></div></div>';
 var h2=hd.cloneNode(true);h2.classList.remove('scrolled');var inn=o.firstChild;inn.insertBefore(h2,tr?inn.children[1]:inn.firstChild);
 D.body.appendChild(o);R.classList.add('v-go');
 var ph=o.querySelector('.gtrack').firstElementChild,pi=o.querySelector('.gtrack img'),to=ph.getBoundingClientRect(),EZ='cubic-bezier(.3,.1,.1,1)',SO='cubic-bezier(.2,.7,.2,1)',T=580,fly=null,run=[];
 var add=function(el,k,opt){opt.fill='both';var a=el.animate(k,opt);run.push(a);return a};
 add(o,[{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
 o.querySelectorAll('.crumbs,.lhero h1,.lrow').forEach(function(x,i){add(x,[{opacity:0,transform:'translate3d(0,12px,0)'},{opacity:1,transform:'none'}],{duration:400,delay:130+i*45,easing:SO})});
 if(src){var r=src.getBoundingClientRect(),w=Math.min(r.width,r.height),x=r.left+(r.width-w)/2,y=r.top+(r.height-w)/2,sc=w/to.width;
  fly=D.createElement('div');fly.id='vfly';fly.style.cssText='left:'+to.left+'px;top:'+to.top+'px;width:'+to.width+'px;height:'+to.height+'px';fly.innerHTML=pic(low);D.body.appendChild(fly);
  ph.style.visibility='hidden';src.style.visibility='hidden';
  add(fly,[{transform:'translate3d('+(x-to.left)+'px,'+(y-to.top)+'px,0) scale('+sc+')'},{transform:'translate3d(0,0,0) scale(1)'}],{duration:T,easing:EZ});
 }else add(ph,[{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:380,easing:EZ});
 /* sharp photo replaces the small one as soon as it is ready */
 var big=new Image(),sharp=new Promise(function(res){big.onload=function(){(big.decode?big.decode():Promise.resolve()).catch(function(){}).then(function(){pi.src=full;if(fly)fly.querySelector('img').src=full;res()})};big.onerror=res});big.src=full;
 /* load the real page now: its details fill in, and the browser then opens it from cache */
 var page=fetch(url,{credentials:'same-origin'}).then(function(q){return q.ok?q.text():''}).then(function(t){if(!t)return;var d=new DOMParser().parseFromString(t,'text/html');var b1=o.querySelector('.gthumbs'),b2=o.querySelector('.lbody'),a1=d.querySelector('.lcard .gthumbs'),a2=d.querySelector('.lcard .lbody');if(!a1||!a2)return;
  b1.innerHTML=a1.innerHTML;b2.innerHTML=a2.innerHTML;[b1,b2].forEach(function(z){z.querySelectorAll('[id]').forEach(function(q){q.removeAttribute('id')});z.querySelectorAll('img').forEach(function(q){q.loading='eager'})});
  var st=Math.max(0,230-(performance.now()-t0));[b1].concat([].slice.call(b2.children)).forEach(function(x,i){add(x,[{opacity:0,transform:'translate3d(0,14px,0)'},{opacity:1,transform:'none'}],{duration:400,delay:st+i*45,easing:SO})});
  /* Buy bar slides up as part of the same movement */
  var bb=d.querySelector('.buybar'),bt=b2.querySelector('.btn');
  if(bb&&bt&&bt.getBoundingClientRect().top>=innerHeight){var cf=D.querySelector('.cfab'),y0=cf?cf.getBoundingClientRect().top:0;bb.removeAttribute('id');bb.classList.add('show');bb.style.transition='none';if(cf)cf.style.transition='none';o.appendChild(bb);
   add(bb,[{transform:'translate3d(0,110%,0)'},{transform:'translate3d(0,0,0)'}],{duration:440,delay:st+90,easing:SO});
   if(cf){var dy=y0-cf.getBoundingClientRect().top;if(dy)add(cf,[{transform:'translate3d(0,'+dy+'px,0)'},{transform:'translate3d(0,0,0)'}],{duration:440,delay:st+90,easing:SO})}}}).catch(function(){});
 var wait=function(ms){return new Promise(function(z){setTimeout(z,ms)})};
 var landed=wait(T+30).then(function(){if(fly){ph.style.visibility='';requestAnimationFrame(function(){requestAnimationFrame(function(){fly&&fly.remove()})})}});
 landed.then(function(){return Promise.race([Promise.all([page,sharp]).then(function(){return Promise.all(run.map(function(a){return a.finished}))}),wait(1100)])}).then(function(){return wait(40)}).then(function(){location.href=url});
 window.__vgoClear=function(){window.__vgo=0;R.classList.remove('v-go','open');o.remove();fly&&fly.remove();if(src){src.style.visibility='';if(!D.querySelector('main .gtrack')&&ok(src)){var b=src.closest('.wsw')||src;b.style.viewTransitionName='carphoto';setTimeout(function(){b.style.viewTransitionName=''},700)}}run.forEach(function(a){try{a.cancel()}catch(e){}});var cf=D.querySelector('.cfab');if(cf)cf.style.transition=''};
 setTimeout(function(){if(window.__vgo&&D.visibilityState==='visible')window.__vgoClear()},12000)};
window.addEventListener('pageshow',function(e){if(e.persisted&&window.__vgoClear)window.__vgoClear()});
/* company chosen -> quietly fetch that company's tiny photos, so the next tap is instant */
window.vwarm=function(b){if(b)['02-clear-view','03-all-weather-2','04-easy-install','05-why-vroqo'].forEach(function(n){new Image().src='/assets/t/vroqo-wiper-'+n+'.jpg'});(window.CARS||[]).forEach(function(c){if(c.b===b&&c.img){var i=new Image();i.src=c.img.replace('/assets/m/cars/','/assets/t/cars/')}})};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey)return;var h=a.getAttribute('href');if(!h||h.charAt(0)!=='/'||h.charAt(1)==='/'||h.indexOf('#')===0)return;try{sessionStorage.setItem('vwarp','1')}catch(x){}},true);
try{window.__arr=!!sessionStorage.getItem('vwarp');sessionStorage.removeItem('vwarp')}catch(e){}
setTimeout(function(){document.documentElement.classList.remove('v-arr')},900);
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
/* phone: the panel always fits the part of the screen you can see (address bar and keyboard included) */
var vv=window.visualViewport;
function fitSheet(){if(!root.classList.contains('open'))return;if(!vv||innerWidth>879){sh.style.height=sh.style.bottom='';sh.classList.remove('kb');return}
 var full=root.clientHeight,kb=full-vv.height>120&&vv.scale<1.05;sh.classList.toggle('kb',kb);sh.style.bottom=Math.max(0,Math.round(full-vv.offsetTop-vv.height))+'px';sh.style.height=Math.round(kb?vv.height-8:vv.height*.9)+'px'}
if(vv){vv.addEventListener('resize',fitSheet);vv.addEventListener('scroll',fitSheet)}
function open(brand){root.classList.add('open');fitSheet();inp.value='';if(brand)showModels(brand);else showBrands();setTimeout(function(){if(window.innerWidth>879)inp.focus()},250)}
function close(){root.classList.remove('open');inp.blur();sh.classList.remove('kb')}
bg.onclick=close;sh.querySelector('.x').onclick=close;
inp.oninput=function(){search(inp.value)};
list.onclick=function(e){var t=e.target.closest('button');if(!t)return;
 if(t.classList.contains('back')){curBrand=null;showBrands();return}
 if(t.dataset.b){showModels(t.dataset.b);setFld();return}
 if(t.dataset.i){close();choose(CARS[+t.dataset.i])}};
document.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(e){e.preventDefault();open(null)}});
document.querySelectorAll('[data-brand]').forEach(function(b){b.onclick=function(e){e.preventDefault();open(b.dataset.brand)}});
var fb=document.getElementById('f-brand'),fm=document.getElementById('f-model');
if(fb)fb.onclick=function(){open(null)};
if(fm)fm.onclick=function(){open(curBrand)};
function setFld(c){if(fb&&curBrand){fb.textContent=curBrand;fb.style.color='var(--ink)';fb.style.fontWeight='600'}
 if(fm){if(c){fm.textContent=c.m;fm.style.color='var(--ink)';fm.style.fontWeight='600'}else{fm.textContent='Select model';fm.style.color='';fm.style.fontWeight=''}}}
function choose(c){curBrand=c.b;try{localStorage.setItem('vroqo_car',c.url)}catch(e){}
 if(window.VROQO_MODE==='car'||!document.getElementById('result')){vgo(c.url,c.b.replace('Maruti Suzuki','Maruti')+' '+c.m);return}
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
if(window.VROQO_MODE==='car'&&bar&&bar.querySelector('a').getAttribute('href')!=='#'){var obs=document.getElementById('buy-main');if(window.__arr&&obs&&obs.getBoundingClientRect().top>=innerHeight){bar.style.transition='none';bar.classList.add('show');setTimeout(function(){bar.style.transition=''},400)}if(obs&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){bar.classList.toggle('show',!e.isIntersecting)})}).observe(obs)}else bar.classList.add('show')}
})();
(function(){
var CARS=window.CARS||[],sb=document.getElementById('s-brand'),sm=document.getElementById('s-model'),go=document.getElementById('s-go');
if(!sb)return;
function fill(b){sm.innerHTML='<option value="">Select</option>'+CARS.filter(function(c){return c.b===b}).map(function(c){return '<option value="'+c.url+'">'+c.m.replace(/&/g,'&amp;')+'</option>'}).join('');sm.disabled=!b;go.disabled=true}
/* company chosen -> glide to the top first, so the photo that turns into their car is in view, then open the model list */
function toTop(done){var sy=Math.round(scrollY),need=sm.getBoundingClientRect().bottom+sy+24-innerHeight,to=Math.max(0,Math.ceil(need));
 var ph=[].filter.call(document.querySelectorAll('.heroimg img,.hprod img'),function(x){return x.offsetWidth}).sort(function(p,q){return q.offsetWidth-p.offsetWidth})[0];
 if(sy<=to+4||!ph)return done();
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){scrollTo(0,to);return done()}
 var t0=0,T=Math.min(520,300+(sy-to)*.5),stop=false,off=function(){stop=true};addEventListener('wheel',off,{passive:true,once:true});addEventListener('touchmove',off,{passive:true,once:true});
 requestAnimationFrame(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/T),e=1-Math.pow(1-k,3);if(!stop)scrollTo({top:sy+(to-sy)*e,behavior:'instant'});if(k<1&&!stop)requestAnimationFrame(f);else{removeEventListener('wheel',off);removeEventListener('touchmove',off);done()}})}
sb.onchange=function(){fill(sb.value);vwarm(sb.value);if(!sb.value)return;setTimeout(function(){toTop(function(){setTimeout(function(){try{sm.focus({preventScroll:true});if(sm.showPicker)sm.showPicker()}catch(e){}},40)})},30)};
sm.onchange=function(){go.disabled=!sm.value;if(sm.value)vgo(sm.value,sm.options[sm.selectedIndex].text)};
go.onclick=function(){if(sm.value)vgo(sm.value,sm.options[sm.selectedIndex].text)};
function fresh(){sb.value='';fill('');['z-d','z-p'].forEach(function(k){var z=document.getElementById(k);if(z&&z.value){z.value='';z.onchange&&k==='z-d'&&z.onchange()}});if(document.activeElement&&document.activeElement.tagName==='SELECT')document.activeElement.blur();try{var u=localStorage.getItem('vroqo_car');var c=CARS.filter(function(x){return x.url===u})[0];var rv=document.getElementById('recent');if(c&&rv){rv.innerHTML='<a href="'+c.url+'">'+(c.img?'<span class="bmi'+(c.plain?' pl':'')+'"><img src="'+c.img+'" width="1600" height="1600" alt=""></span>':'')+'<span class="rvt"><small>Recently viewed</small><b>'+c.b.replace('Maruti Suzuki','Maruti')+' '+c.m.replace(/&/g,'&amp;')+'</b></span><i aria-hidden="true">&rsaquo;</i></a>';rv.style.display='block'}}catch(e){}}
fresh();window.addEventListener('pageshow',function(e){if(!e.persisted)return;var pk=document.querySelector('.pick'),h=pk.offsetHeight,above=pk.getBoundingClientRect().bottom<0;fresh();if(above&&pk.offsetHeight!==h)scrollBy({top:pk.offsetHeight-h,behavior:'instant'})});
})();
(function(){if(!('IntersectionObserver' in window))return;var els=document.querySelectorAll('main section, .ticons, .lcard');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight)return;el.classList.add('rv');io.observe(el)})})();

document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey)return;var h=a.getAttribute('href')||'';if(/^\/cars\/[^#]+\/$/.test(h)){e.preventDefault();var ti=a.querySelector('img');vgo(h,'',ti&&!ti.closest('.bmi')?ti:null)}});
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

/* moving strips (brands, popular cars): steady glide, eases to a stop under the mouse, can be swiped, rests off-screen */
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||!document.body.animate)return;
[['.bmq','.bmq-t',62],['.pmq','.pmq-t',34]].forEach(function(q){var box=document.querySelector(q[0]),t=box&&box.querySelector(q[1]);if(!t)return;box.classList.add('js');
 var n=t.children.length/2,half,an,rate=1,hover=false,drag=null,moved=0,raf=0,sp=q[2],seen=true;
 function build(){var keep=an&&half?(an.currentTime%(half/sp*1000))/(half/sp*1000):0;half=t.children[n].offsetLeft-t.children[0].offsetLeft;if(!half)return;var d=half/sp*1000;if(an)an.cancel();
  an=t.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d('+-half+'px,0,0)'}],{duration:d,iterations:Infinity,easing:'linear'});an.currentTime=d*500+keep*d;an.playbackRate=drag?0:rate;if(!seen)an.pause()}
 function ease(){cancelAnimationFrame(raf);var last=performance.now();raf=requestAnimationFrame(function f(now){if(drag)return;var to=hover?0:1,k=1-Math.exp(-(now-last)/170);last=now;rate+=(to-rate)*k;if(Math.abs(to-rate)<.01)rate=to;an.playbackRate=rate;if(rate!==to)raf=requestAnimationFrame(f)})}
 build();var rz,w0=innerWidth;addEventListener('resize',function(){if(innerWidth===w0)return;w0=innerWidth;clearTimeout(rz);rz=setTimeout(build,150)});
 box.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hover=true;ease()}});
 box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!drag){hover=false;ease()}});
 box.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){hover=true;ease()}});box.addEventListener('focusout',function(){hover=false;ease()});
 box.addEventListener('pointerdown',function(e){if(e.button)return;cancelAnimationFrame(raf);drag={x:e.clientX,y:e.clientY,t0:an.currentTime,v:0,lx:e.clientX,lt:e.timeStamp,on:false};moved=0;an.playbackRate=0});
 addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));if(!drag.on&&moved>6)drag.on=true;if(drag.on)an.currentTime=drag.t0-dx/sp*1000;var dt=e.timeStamp-drag.lt;if(dt>0){drag.v=.7*(e.clientX-drag.lx)/dt*1000+.3*drag.v;drag.lx=e.clientX;drag.lt=e.timeStamp}});
 function up(e){if(!drag)return;var v=drag.on&&e.timeStamp-drag.lt<90?drag.v:0;drag=null;hover=e.pointerType==='mouse'&&box.matches(':hover');rate=Math.max(-40,Math.min(40,-v/sp));ease()}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 box.addEventListener('click',function(e){if(moved>8){e.preventDefault();e.stopPropagation();moved=0}},true);box.addEventListener('dragstart',function(e){e.preventDefault()});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;if(seen)an.play();else an.pause()},{rootMargin:'120px'}).observe(box)})})();

/* gold dust behind the logo as it drives in (landing / refresh only) */
(function(){if(!document.documentElement.classList.contains('v-intro'))return;var im=document.querySelector('header .logo img');if(!im||!im.getAnimations)return;
 var an=im.getAnimations()[0];if(!an||an.playState==='finished')return;
 var hd=document.querySelector('header'),hr=hd.getBoundingClientRect(),w=im.offsetWidth,h=im.offsetHeight,x0=im.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=Math.min(innerWidth,760),H=130,top=Math.max(0,hr.top),base=hr.top+hr.height/2+h*.42-top,left=im.parentNode.getBoundingClientRect().left;
 var c=document.createElement('canvas');c.id='vdust';c.width=W*d;c.height=H*d;c.style.cssText='position:absolute;left:0;top:'+(top+scrollY)+'px;width:'+W+'px;height:'+H+'px;pointer-events:none;z-index:60';document.body.appendChild(c);
 var g=c.getContext('2d');g.scale(d,d);var cols=['#E8C98A','#D9B77A','#C9A063','#F0DDB4','#B88E50'],P=[],last=0,lx=null,puff=false;
 function add(x,y,vx,vy,s,l){P.push({x:x,y:y,vx:vx,vy:vy,s:s,l:l,a:0,c:cols[Math.random()*5|0]})}
 requestAnimationFrame(function f(t){var dt=last?Math.min(.034,(t-last)/1000):.016;last=t;var fin=an.playState==='finished',x=im.getBoundingClientRect().left+4,v=lx===null?0:(x-lx)/dt;lx=x;
  if(!fin&&v>60)for(var i=0,n=Math.min(5,Math.ceil(v/260));i<n;i++)add(x+Math.random()*w*.3,base-Math.random()*5,-40-Math.random()*90,-12-Math.random()*46,.6+Math.random()*1.5,.5+Math.random()*.45);
  if(!puff&&lx>left-6){puff=true;for(i=0;i<34;i++){var an2=Math.random()*Math.PI;add(left+w*(.1+Math.random()*.75),base,Math.cos(an2)*(30+Math.random()*95)+26,-Math.sin(an2)*(14+Math.random()*62),.7+Math.random()*1.9,.55+Math.random()*.5)}}
  g.clearRect(0,0,W,H);P=P.filter(function(p){p.a+=dt;return p.a<p.l});
  P.forEach(function(p){var k=p.a/p.l,q=Math.exp(-2.6*dt);p.vx*=q;p.vy=p.vy*q+26*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=(k<.15?k/.15:1-(k-.15)/.85)*.85;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s*(1+k*.7),0,6.283);g.fill()});
  if(fin&&!P.length||window.__vgo)c.remove();else requestAnimationFrame(f)})})();
