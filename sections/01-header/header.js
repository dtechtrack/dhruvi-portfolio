{
  const hd=document.getElementById('hd');
  const links=[...hd.querySelectorAll('.hd__nav a')];
  const menu=hd.querySelector('.hd__menu');
  let last=scrollY;
  addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('solid',y>40);if(!hd.classList.contains('open'))hd.classList.toggle('away',y>last&&y>240);last=y},{passive:true});
  menu.addEventListener('click',()=>{const o=!hd.classList.contains('open');hd.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'close':'menu'});
  links.forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('open');menu.textContent='menu'}));
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('main section').forEach(s=>spy.observe(s));
}
