/* 05 About + 06 Footer: reveals, count-up, local clock. */
(function(){
  const els=document.querySelectorAll('.ab-rv,.ft-rv');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
    e.target.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n,t0=performance.now();const tick=t=>{const f=Math.min(1,(t-t0)/900);b.textContent=Math.round(n*(1-Math.pow(1-f,3)));if(f<1)requestAnimationFrame(tick)};b.textContent='0';requestAnimationFrame(tick);setTimeout(()=>{b.textContent=n},1000)})}),{threshold:.15});
  els.forEach(el=>io.observe(el));
  document.querySelectorAll('[data-asset]').forEach(a=>a.href=(window.ASSET_BASE??'../../')+a.getAttribute('href'));
  const clk=document.getElementById('ftclock');
  if(clk){const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false});const up=()=>{clk.textContent=f.format(new Date())+' IST'};up();setInterval(up,30000)}
  const cv=document.getElementById('dusk');
  if(cv&&window.PixelScene)PixelScene(cv,{scenes:['river'],auto:false});
  const cp=document.getElementById('ftcopy');
  if(cp)cp.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(cp.dataset.mail);cp.classList.add('ok');cp.querySelector('span').textContent='Copied';setTimeout(()=>{cp.classList.remove('ok');cp.querySelector('span').textContent='Copy email'},1600)});
})();
