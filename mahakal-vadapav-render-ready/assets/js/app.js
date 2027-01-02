document.addEventListener("DOMContentLoaded",()=>{
  const grid=document.getElementById("productGrid");
  const filters=document.getElementById("filters");
  const search=document.getElementById("searchInput");
  let category="all";
  const products=window.MAHAKAL_PRODUCTS||[];
  function render(){
    const term=(search.value||"").trim().toLowerCase();
    const shown=products.filter(p=>(category==="all"||p.category===category)&&p.name.toLowerCase().includes(term));
    grid.innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-visual"><span class="food-emoji" aria-hidden="true">${p.icon}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><strong class="price">₹${p.price}</strong><span class="category-label">${p.category==="vadapav"?"MAHAKAL FAVOURITE":"REFRESHING DRINK"}</span></div></div></article>`).join(""):`<p>No matching items found. Try another search.</p>`;
  }
  filters.addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;category=b.dataset.filter;filters.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));render();});
  search.addEventListener("input",render);
  const config=window.MAHAKAL_CONFIG||{};
  const map=document.getElementById("mapLink");if(map&&config.mapUrl)map.href=config.mapUrl;
  document.getElementById("year").textContent=new Date().getFullYear();
  const toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
  toggle.addEventListener("click",()=>nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
  render();
});