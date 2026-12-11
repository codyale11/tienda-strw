const CFG={brand:'ASFALTO CLUB',wa:'50600000000',cur:'₡'};
const COLORS={Negro:'#0c0c0c',Hueso:'#e8e4da',Cemento:'#8a8a86',Rojo:'#d4141c'};
const T=['S','M','L','XL'],SN=['40','42','44'],U=['Única'];
const P=[
{id:1,n:'Tee Venice',c:'Camisetas',p:18500,col:['Negro','Hueso','Rojo'],s:T,new:1},
{id:2,n:'Tee Skid Row',c:'Camisetas',p:17500,col:['Hueso','Cemento'],s:T},
{id:3,n:'Hoodie Sunset',c:'Hoodies',p:38500,col:['Negro','Cemento'],s:T,new:1},
{id:4,n:'Hoodie Crenshaw',c:'Hoodies',p:42000,col:['Hueso','Rojo'],s:T},
{id:5,n:'Cargo Alameda',c:'Cargos',p:36500,col:['Negro','Cemento'],s:T,new:1},
{id:6,n:'Cargo Rampa',c:'Cargos',p:34000,col:['Cemento','Hueso'],s:T},
{id:7,n:'Sneaker Muscle',c:'Sneakers',p:62000,col:['Hueso','Negro'],s:SN,new:1},
{id:8,n:'Sneaker Pier',c:'Sneakers',p:58000,col:['Negro','Rojo'],s:SN},
{id:9,n:'Gorra Trucker',c:'Gorras',p:12500,col:['Negro','Rojo'],s:U},
{id:10,n:'Gorra 5 Panel',c:'Gorras',p:13500,col:['Hueso','Cemento'],s:U},
{id:11,n:'Tote Concreto',c:'Accesorios',p:9500,col:['Negro','Hueso'],s:U},
{id:12,n:'Cinturón Táctico',c:'Accesorios',p:11000,col:['Negro','Cemento'],s:U,new:1}
];
const CATS=['Todo','Camisetas','Hoodies','Cargos','Sneakers','Gorras','Accesorios'];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=n=>CFG.cur+n.toLocaleString('es-CR');
const prod=id=>P.find(p=>p.id===id);
const db=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
let cart=db('ac-cart')||[],favs=db('ac-favs')||[],F={cat:'Todo',size:'',col:'',price:'',q:''},S={},tab='cart';
document.documentElement.classList.add('js');

const ph=(t,i,c)=>{const bg=COLORS[c]||COLORS.Negro,fg=c==='Hueso'?'#0c0c0c':'#e8e4da';
return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><filter id="n"><feTurbulence baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .12 0"/></filter><rect width="400" height="500" fill="${bg}"/><rect x="${40+i*90}" y="${60+i*40}" width="200" height="260" fill="none" stroke="${fg}" stroke-opacity=".25" stroke-width="3"/><rect x="0" y="${380-i*30}" width="400" height="12" fill="#d4141c"/><text x="20" y="460" font-family="Impact,sans-serif" font-size="42" fill="${fg}">${t}</text><rect width="400" height="500" filter="url(#n)"/></svg>`)};
const img=(p,c,i=0)=>ph(p.n.toUpperCase(),i,c||p.col[0]);

const card=p=>`<article class="card reveal"><button class="img" data-open="${p.id}" aria-label="Ver ${p.n}"><img src="${img(p)}" alt="${p.n}" width="400" height="500" loading="lazy"></button><button class="fav ${favs.includes(p.id)?'on':''}" data-fav="${p.id}" aria-label="Favorito: ${p.n}" aria-pressed="${favs.includes(p.id)}">♥</button>${p.new?'<span class="tag">Drop</span>':''}<h3>${p.n}</h3><p>${fmt(p.p)}</p></article>`;
const ok=p=>(F.cat==='Todo'||p.c===F.cat)&&(!F.size||p.s.includes(F.size))&&(!F.col||p.col.includes(F.col))&&(!F.price||(([a,b])=>p.p>=a&&p.p<b)(F.price.split('-').map(Number)))&&(!F.q||(p.n+' '+p.c).toLowerCase().includes(F.q));

function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});$$('.reveal:not(.in)').forEach(el=>io.observe(el))}
function shop(){const r=P.filter(ok);$('#pg').innerHTML=r.map(card).join('')||'<p class="empty">Sin resultados. Cambia o quita algún filtro.</p>';$('#cnt').textContent=r.length+' piezas';$$('[data-cat]').forEach(b=>b.classList.toggle('on',b.dataset.cat===F.cat));reveal()}
function filters(){const opt=(a,l)=>`<option value="">${l}</option>`+a.map(x=>`<option>${x}</option>`).join('');
$('#flt').innerHTML=`<div class="chips" role="group" aria-label="Categoría">${CATS.map(c=>`<button data-cat="${c}">${c}</button>`).join('')}</div><select data-f="size" aria-label="Talla">${opt([...T,...SN,...U],'Talla')}</select><select data-f="col" aria-label="Color">${opt(Object.keys(COLORS),'Color')}</select><select data-f="price" aria-label="Precio"><option value="">Precio</option><option value="0-20000">Hasta ₡20 000</option><option value="20000-40000">₡20 000 a ₡40 000</option><option value="40000-99999999">Más de ₡40 000</option></select>`}

function total(){return cart.reduce((a,i)=>a+prod(i.id).p*i.q,0)}
function drawer(){$('#fc').textContent=favs.length;$('#cc').textContent=cart.reduce((a,i)=>a+i.q,0);
$$('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
if(tab==='cart'){$('#dl').innerHTML=cart.map((i,k)=>{const p=prod(i.id);return `<div class="li"><img src="${img(p,i.col)}" alt="" width="64" height="80"><div><h4>${p.n}</h4><small>${i.col} · ${i.size}</small><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Quitar uno">−</button>${i.q}<button data-q="${k}" data-d="1" aria-label="Añadir uno">+</button></div></div><b>${fmt(p.p*i.q)}</b></div>`}).join('')||'<p class="empty">Tu bolsa está vacía. Elige una pieza del catálogo.</p>';
$('#df').innerHTML=cart.length?`<div class="tot"><span>Total</span><b>${fmt(total())}</b></div><button class="btn" data-order>Pedir por WhatsApp</button><small>Disponibilidad y pago se confirman por WhatsApp.</small>`:''}
else{$('#dl').innerHTML=favs.map(id=>{const p=prod(id);return `<div class="li"><img src="${img(p)}" alt="" width="64" height="80"><div><h4>${p.n}</h4><small>${fmt(p.p)}</small></div><button class="btn" data-open="${id}">Ver</button></div>`}).join('')||'<p class="empty">Aún no tienes favoritos. Toca ♥ en una pieza.</p>';$('#df').innerHTML=''}}
function drawerOpen(t){tab=t;drawer();$('#dr').classList.add('open');$('#dr').inert=false;$('#ov').classList.add('open');$('#dr button').focus()}
function drawerClose(){$('#dr').classList.remove('open');$('#dr').inert=true;$('#ov').classList.remove('open')}
function saveAll(){db('ac-cart',cart);db('ac-favs',favs);drawer()}

function toggleFav(id){favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];$$(`[data-fav="${id}"]`).forEach(b=>{const on=favs.includes(id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});saveAll()}

const pm=$('#pm');
function openP(id){S={id,size:'',col:prod(id).col[0],img:0};renderP();if(!pm.open)pm.showModal()}
function renderP(){const p=prod(S.id);pm.innerHTML=`<button class="x" data-pclose aria-label="Cerrar">✕</button><div class="pg"><div><div class="zoom"><img src="${img(p,S.col,S.img)}" alt="${p.n}, vista ${S.img+1}" width="400" height="500"></div><div class="th">${[0,1,2].map(i=>`<button data-img="${i}" class="${i===S.img?'on':''}" aria-label="Vista ${i+1}"><img src="${img(p,S.col,i)}" alt="" width="400" height="500"></button>`).join('')}</div></div><div class="inf"><p class="kick">${p.c}</p><h2>${p.n}</h2><p class="pr">${fmt(p.p)}</p><fieldset><legend>Color: ${S.col}</legend>${p.col.map(c=>`<button class="sw ${c===S.col?'on':''}" data-col="${c}" style="--c:${COLORS[c]}" aria-label="${c}" aria-pressed="${c===S.col}"></button>`).join('')}</fieldset><fieldset><legend>Talla</legend>${p.s.map(s=>`<button class="sz ${s===S.size?'on':''}" data-size="${s}" aria-pressed="${s===S.size}">${s}</button>`).join('')}</fieldset>${S.err?'<p class="err" role="alert">Elige una talla para añadir.</p>':''}<button class="btn" data-add>Añadir a la bolsa</button><button class="btn ghost" data-fav="${p.id}">♥ Favorito</button></div></div>`}
function add(){if(!S.size){S.err=1;renderP();return}
const x=cart.find(i=>i.id===S.id&&i.size===S.size&&i.col===S.col);x?x.q++:cart.push({id:S.id,size:S.size,col:S.col,q:1});saveAll();pm.close();drawerOpen('cart')}
function order(){const m=`Hola ${CFG.brand}, quiero hacer este pedido:\n`+cart.map(i=>{const p=prod(i.id);return `• ${p.n} (${i.col}, talla ${i.size}) x${i.q}: ${fmt(p.p*i.q)}`}).join('\n')+`\nTotal: ${fmt(total())}\n¿Me confirman disponibilidad y forma de pago?`;window.open(`https://wa.me/${CFG.wa}?text=${encodeURIComponent(m)}`,'_blank','noopener')}
function menu(o){const m=$('#menu');m.classList.toggle('open',o);$('#bm').setAttribute('aria-expanded',o);$('#bm').textContent=o?'CERRAR':'MENÚ';document.body.style.overflow=o?'hidden':''}

document.addEventListener('click',e=>{const t=e.target.closest('[data-open],[data-fav],[data-drawer],[data-close],[data-tab],[data-q],[data-order],[data-pclose],[data-img],[data-col],[data-size],[data-add],[data-cat],#bm,#menu a,.col');if(!t)return;const d=t.dataset;
if(d.open){drawerClose();openP(+d.open)}
else if(d.fav)toggleFav(+d.fav);
else if(d.drawer)drawerOpen(d.drawer);
else if('close' in d)drawerClose();
else if(d.tab){tab=d.tab;drawer()}
else if(d.q){const i=cart[+d.q];i.q+=+d.d;if(i.q<1)cart.splice(+d.q,1);saveAll()}
else if('order' in d)order();
else if('pclose' in d)pm.close();
else if(d.img){S.img=+d.img;renderP()}
else if(d.col){S.col=d.col;renderP()}
else if(d.size){S.size=d.size;S.err=0;renderP()}
else if('add' in d)add();
else if(d.cat){F.cat=d.cat;shop()}
else if(t.classList.contains('col')){F.cat=d.c;shop()}
else if(t.id==='bm')menu(!$('#menu').classList.contains('open'));
else menu(false)});
document.addEventListener('change',e=>{const f=e.target.dataset.f;if(f){F[f]=e.target.value;shop()}});
$('#q').addEventListener('input',e=>{F.q=e.target.value.trim().toLowerCase();shop();if(F.q)$('#shop').scrollIntoView()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){drawerClose();menu(false)}});
pm.addEventListener('click',e=>{if(e.target===pm)pm.close()});
pm.addEventListener('mousemove',e=>{const z=e.target.closest('.zoom');if(z){const r=z.getBoundingClientRect();z.firstElementChild.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`}});

$$('.mq').forEach(m=>{const c=m.firstElementChild.cloneNode(true);c.setAttribute('aria-hidden','true');m.append(c,m.firstElementChild.cloneNode(true),m.firstElementChild.cloneNode(true))});
$$('.mq').forEach(m=>{m.style.animationDuration='28s'});
$$('img[data-ph]').forEach(i=>{const[t,c]=i.dataset.ph.split('|');i.src=ph(t,+i.dataset.v||0,c)});
$$('[data-wa]').forEach(a=>{a.href=`https://wa.me/${CFG.wa}?text=${encodeURIComponent('Hola '+CFG.brand+', tengo una consulta.')}`;a.target='_blank';a.rel='noopener'});
$('#dg').innerHTML=P.filter(p=>p.new).map(card).join('');
filters();shop();drawer();reveal();
