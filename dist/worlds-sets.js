/* Pointer and keyboard state for the three sets, plus their single entrance. */
(()=>{
 const root=document.querySelector('.worlds-sets');if(!root)return;
 const map=root.querySelector('.worlds-map');
 const activate=name=>{if(name)root.dataset.active=name;else delete root.dataset.active};
 const worldOf=event=>event.target.closest?.('[data-world-link]')?.dataset.worldLink;
 map.addEventListener('pointerover',event=>{if(event.pointerType==='mouse')activate(worldOf(event))});
 map.addEventListener('pointerleave',()=>activate(null));
 root.addEventListener('focusin',event=>{if(event.target.matches(':focus-visible'))activate(worldOf(event))});
 root.addEventListener('focusout',()=>activate(null));
 addEventListener('pageshow',()=>activate(null));
 if(!('IntersectionObserver' in window))return;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)root.classList.add('is-apart');
 let arrived=false;
 new IntersectionObserver(([entry])=>{
  root.classList.toggle('is-away',!entry.isIntersecting);
  if(entry.intersectionRatio>=.3&&!arrived){arrived=true;root.classList.remove('is-apart');setTimeout(()=>root.classList.add('has-arrived'),1600)}
 },{threshold:[0,.3]}).observe(map);
})();
