(() => {
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.nav');
 toggle.addEventListener('click',()=>{
   const open=nav.classList.toggle('open');
   toggle.setAttribute('aria-expanded',String(open));
   toggle.textContent=open?'✕':'☰';
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
   nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';
 }));
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{
     entries.forEach(entry=>{
       if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
     });
   },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
   items.forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';observer.observe(el);});
 }else{items.forEach(el=>el.classList.add('visible'));}
 const topBtn=document.querySelector('.to-top');
 window.addEventListener('scroll',()=>topBtn.classList.toggle('show',window.scrollY>500),{passive:true});
 topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
 document.getElementById('year').textContent=new Date().getFullYear();
 // Graceful fallback if a retailer's image blocks hotlinking.
 document.querySelectorAll('.drink-photo img').forEach(img=>{
   img.addEventListener('error',()=>{img.style.opacity='.18';img.alt='Campa product image unavailable';},{once:true});
 });
})();