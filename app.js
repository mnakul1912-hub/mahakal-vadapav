(() => {
 const products=(window.MAHAKAL_PRODUCTS||[]).filter(p=>p.active!==false);
 const grid=document.getElementById('product-grid'),filters=document.getElementById('filters'),search=document.getElementById('search');
 let category='All';
 const cats=['All',...new Set(products.map(p=>p.category).filter(Boolean))];
 cats.forEach(c=>{const b=document.createElement('button');b.type='button';b.className='filter-btn'+(c==='All'?' active':'');b.textContent=c;b.addEventListener('click',()=>{category=c;filters.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));render();});filters.appendChild(b);});
 function render(){
  const q=search.value.trim().toLowerCase();
  const list=products.filter(p=>(category==='All'||p.category===category)&&`${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q));
  grid.replaceChildren();
  if(!list.length){const empty=document.createElement('p');empty.className='empty-state';empty.textContent='No matching items found. Try another search.';grid.append(empty);return;}
  list.forEach((p,i)=>{
   const card=document.createElement('article');card.className='product-card reveal';card.style.setProperty('--delay',`${Math.min(i,7)*55}ms`);
   const visual=document.createElement('div');visual.className='product-visual';
   const img=document.createElement('img');img.src=p.image||'';img.alt=p.name;img.loading='lazy';img.decoding='async';img.onerror=()=>{img.remove();const e=document.createElement('span');e.className='fallback-emoji';e.textContent=p.category==='Campa Cold Drinks'?'🥤':'🍔';visual.append(e);};visual.append(img);
   const tag=document.createElement('span');tag.className='product-tag';tag.textContent=p.tag||p.category;visual.append(tag);
   const info=document.createElement('div');info.className='product-info';
   const top=document.createElement('div');top.className='product-top';
   const name=document.createElement('h3');name.textContent=p.name;
   const price=document.createElement('strong');price.className='price';price.textContent=p.priceLabel||`₹${p.price}`;
   top.append(name,price);
   const desc=document.createElement('p');desc.textContent=p.description;
   info.append(top,desc);card.append(visual,info);grid.append(card);
  });
  observeReveals();
 }
 search.addEventListener('input',render);render();
 const cfg=window.MAHAKAL_CONFIG||{};
 document.getElementById('shop-address').textContent=cfg.address||'Please contact the shop for location.';
 document.getElementById('shop-hours').textContent=cfg.hours||'Please contact the shop for timings.';
 document.getElementById('year').textContent=new Date().getFullYear();
 const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav');
 toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
 function observeReveals(){
  const nodes=document.querySelectorAll('.reveal:not(.is-visible)');
  if(!('IntersectionObserver' in window)){nodes.forEach(n=>n.classList.add('is-visible'));return;}
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});
  nodes.forEach(n=>io.observe(n));
 }
 observeReveals();
})();