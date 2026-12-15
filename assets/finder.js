(function(){
var CARS=window.CARS||[],MM={"12":300,"14":350,"16":400,"17":425,"18":450,"19":475,"20":500,"21":525,"22":550,"24":600,"26":650};
var root=document.documentElement,body=document.body;
var bg=document.createElement('div');bg.className='sheet-bg';
var sh=document.createElement('div');sh.className='sheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-label','Choose your car');
sh.innerHTML='<div class="grab"></div><div class="sh"><h3 class="serif">Choose your car</h3><button class="x" aria-label="Close">&times;</button></div><div class="search"><input type="search" placeholder="Search car, e.g. Creta, Swift, Nexon" autocomplete="off"></div><div class="body"></div>';
body.appendChild(bg);body.appendChild(sh);
var inp=sh.querySelector('input'),list=sh.querySelector('.body');
var brands=[];CARS.forEach(function(c){if(brands.indexOf(c.b)<0)brands.push(c.b)});brands.sort();
function esc(s){return s.replace(/[&<>"]/g,function(x){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]})}
function sizeTxt(c){return c.single?c.d+'″ single':c.d+'″ + '+c.p+'″'}
function opt(c,showBrand){return '<button class="opt" data-i="'+CARS.indexOf(c)+'">'+esc((showBrand?c.b+' ':'')+c.m)+'<span>'+sizeTxt(c)+'</span></button>'}
function showBrands(){list.innerHTML='<div class="grp">Brands</div>'+brands.map(function(b){var n=CARS.filter(function(c){return c.b===b}).length;return '<button class="opt" data-b="'+esc(b)+'">'+esc(b)+'<span>'+n+' models</span></button>'}).join('')}
function showModels(b){list.innerHTML='<button class="back">&larr; All brands</button><div class="grp">'+esc(b)+'</div>'+CARS.filter(function(c){return c.b===b}).map(function(c){return opt(c,false)}).join('')}
function search(q){q=q.trim().toLowerCase();if(!q){showBrands();return}
 var r=CARS.filter(function(c){return (c.b+' '+c.m).toLowerCase().indexOf(q)>=0||c.m.toLowerCase().replace(/[^a-z0-9]/g,'').indexOf(q.replace(/[^a-z0-9]/g,''))>=0});
 list.innerHTML=r.length?r.map(function(c){return opt(c,true)}).join(''):'<p class="none">No match. Message us on WhatsApp and we will tell you the right size.</p>'}
function open(){root.classList.add('open');inp.value='';showBrands();setTimeout(function(){if(window.innerWidth>879)inp.focus()},250)}
function close(){root.classList.remove('open')}
bg.onclick=close;sh.querySelector('.x').onclick=close;
inp.oninput=function(){search(inp.value)};
list.onclick=function(e){var t=e.target.closest('button');if(!t)return;
 if(t.classList.contains('back')){showBrands();return}
 if(t.dataset.b){showModels(t.dataset.b);return}
 if(t.dataset.i){choose(CARS[+t.dataset.i]);close()}};
document.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(e){e.preventDefault();open()}});
function choose(c){try{localStorage.setItem('vroqo_car',c.url)}catch(e){}
 if(window.VROQO_MODE==='car'){location.href=c.url;return}
 render(c,true)}
var R=document.getElementById('result'),bar=document.getElementById('buybar'),mc=document.getElementById('mycar');
function buyUrl(c){return 'https://www.amazon.in/dp/'+c.a}
function render(c,scroll){if(!R)return;
 var name=c.b+' '+c.m;
 var rows=c.single?'<tr><td>Front wiper (single)</td><td>'+c.d+'″<small>'+MM[c.d]+' mm</small></td></tr>':'<tr><td>Driver side</td><td>'+c.d+'″<small>'+MM[c.d]+' mm</small></td></tr><tr><td>Passenger side</td><td>'+c.p+'″<small>'+MM[c.p]+' mm</small></td></tr>';
 var buy=c.a?'<div class="price"><b>'+(c.single?'₹559':'₹768')+'</b>'+(c.single?'':'<s>₹1,398</s><em>45% off</em>')+'</div><a class="btn block" href="'+buyUrl(c)+'" target="_blank" rel="noopener">Buy on Amazon</a><p class="small">Delivered by Amazon. Easy returns through Amazon.</p>':'<p class="small">A matched VROQO pair for this car is coming soon. Message us on WhatsApp for options.</p>';
 R.innerHTML=(c.img?'<div class="ri"><img src="'+c.img+'" width="1600" height="1600" alt="VROQO wiper blades for '+esc(name)+'"></div>':'')+'<div class="rb"><div class="fit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>Sized for your car</div><h3 class="serif">'+esc(name)+'</h3><table class="spec">'+rows+'</table>'+buy+'<p class="small"><a href="'+c.url+'" style="color:var(--em)">Full fitting guide for this car &rarr;</a></p></div>';
 R.classList.add('show');
 if(mc){mc.style.display='flex';mc.querySelector('b').textContent=name}
 if(bar&&c.a){bar.querySelector('b').textContent=name;bar.querySelector('span').textContent=sizeTxt(c)+' · '+(c.single?'₹559':'₹768');bar.querySelector('a').href=buyUrl(c);bar.classList.add('show')}
 if(scroll)document.getElementById('fit').scrollIntoView({behavior:'smooth',block:'start'})}
if(window.VROQO_MODE!=='car'){try{var u=localStorage.getItem('vroqo_car');var c=CARS.filter(function(x){return x.url===u})[0];if(c)render(c,false)}catch(e){}}
if(window.VROQO_MODE==='car'&&bar){var obs=document.getElementById('buy-main');if(obs&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){bar.classList.toggle('show',!e.isIntersecting)})}).observe(obs)}else bar.classList.add('show')}
})();
