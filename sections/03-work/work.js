(()=>{
  const A=(window.ASSET_BASE??'../../')+'assets/work/';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons={
    patent:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="14" y="8" width="36" height="48" rx="4"/><path d="M22 20h20M22 28h20M22 36h12"/><circle cx="42" cy="46" r="7"/><path d="M38 52l-2 8 6-3 6 3-2-8"/></svg>',
    paper:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8h22l10 10v38H18z"/><path d="M40 8v10h10M24 28h20M24 36h20M24 44h14"/></svg>',
    award:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="24" r="14"/><path d="M24 36l-6 20 14-7 14 7-6-20"/><text x="32" y="29" text-anchor="middle" font-size="13" font-family="Geist,sans-serif" fill="currentColor" stroke="none">3</text></svg>'
  };
  const visual=p=>{
    if(p.visual==='deck'){
      const bar=u=>`<div class="br__bar"><i></i><i></i><i></i><span>${esc(u)}</span></div>`;
      const backs=(p.video?p.imgs:p.imgs.slice(1)).map((im,i)=>`<div class="br back b${i+1}">${bar(p.url)}<img src="${A+im}" alt="" loading="lazy"></div>`).reverse().join('');
      const front=p.video?`<div class="br front">${bar(p.url)}<img src="${A+p.poster}" alt="" loading="lazy"><video src="${A+p.video}" muted loop playsinline preload="none"></video></div><span class="play">Walkthrough</span>`:`<div class="br front">${bar(p.url)}<img src="${A+p.imgs[0]}" alt="" loading="lazy"></div>`;
      const q=p.quote?`<figure class="qt"><blockquote>“${esc(p.quote.text)}”</blockquote><figcaption>${esc(p.quote.by)}</figcaption></figure>`:'';
      return `<div class="dk">${backs}${front}</div>${q}`;
    }
    if(p.visual==='orbitfx'){
      const q=p.quote?`<figure class="qt"><blockquote>“${esc(p.quote.text)}”</blockquote><figcaption>${esc(p.quote.by)}</figcaption></figure>`:'';
      return `<div class="ofx"><canvas aria-label="Orbitmode wordmark in star particles with an orbiting planet"></canvas></div>${q}`;
    }
    if(p.visual==='mock')return `<img class="mock" src="${A+p.imgs[0]}" alt="" loading="lazy">`;
    if(p.visual==='full')return `<img class="full" src="${A+p.imgs[0]}" alt="" loading="lazy">`;
    if(p.visual==='compare'){
      const [ref,ai,pack]=p.imgs;
      return `<div class="cmp"><figure class="cmp__f a"><img src="${A+ref}" alt="" loading="lazy"><figcaption>Client photo</figcaption></figure><figure class="cmp__f b"><img src="${A+ai}" alt="" loading="lazy"><figcaption>AI render</figcaption></figure><span class="cmp__eq">Same pack, no shoot</span>${pack?`<img class="cmp__pack" src="${A+pack}" alt="" loading="lazy">`:''}</div>`;
    }
    if(p.visual==='reels'){
      const side=(p.imgs||[]).map((im,i)=>`<img class="rl__side s${i+1}" src="${A+im}" alt="" loading="lazy">`).join('');
      return `<div class="rl">${side}${p.reels.map((r,i)=>`<div class="rl__ph r${i+1}"><img src="${A+r.poster}" alt="" loading="lazy"><video src="${A+r.video}" muted loop playsinline preload="none"></video></div>`).join('')}</div><span class="play">Social reels</span>`;
    }
    if(p.visual==='orbit')return `<div class="ob"><div class="br__bar"><i></i><i></i><i></i><span>orbitmodemedia.com</span></div><div class="ob__rings">${[['0%','38s'],['14%','26s'],['28%','18s']].map(r=>`<span style="--i:${r[0]};--s:${r[1]}"></span>`).join('')}</div><div class="ob__copy"><b style="width:90%"></b><b class="g"></b><b class="s"></b><b class="s" style="width:60%"></b><em></em></div></div>`;
    if(p.visual==='video')return `<div class="br"><div class="br__bar"><i></i><i></i><i></i><span>corporategear.com</span></div><img src="${A+p.poster}" alt="" loading="lazy"><video src="${A+p.video}" muted loop playsinline preload="none"></video></div><span class="play">Walkthrough</span>`;
    if(p.visual==='stack')return `<div class="stk ${p.imgs.length===2?'two':''}">${p.imgs.map(i=>`<img src="${A+i}" alt="" loading="lazy">`).join('')}</div>`;
    if(p.visual==='phones')return `<div class="ph">${p.imgs.map(i=>`<img src="${A+i}" alt="" loading="lazy">`).join('')}</div>`;
    if(p.visual==='badge')return p.img?`<img class="bimg${p.fit==='contain'?' ct':''}" src="${A+p.img}" alt="" loading="lazy" style="object-position:${p.pos==='top'?'center top':'center'}">`:icons[p.icon];
    return '';
  };
  window.WORK_VISUAL=visual;
  const groupsEl=document.getElementById('groups');
  if(!groupsEl)return;
  let n=0;
  groupsEl.innerHTML=GROUPS.map(g=>{
    const items=PROJECTS.filter(p=>p.group===g.id);
    return `<div class="grp"${g.id==='research'?' id="research"':''} data-g="${g.id}" data-tint="var(--tint-${g.hue})" style="--h:var(--hue-${g.hue});--t:var(--tint-${g.hue})">
      <div class="grp__head"><b></b><h3>${esc(g.name)}<small>${String(items.length).padStart(2,'0')}</small></h3><p>${esc(g.note)}</p></div>
      <div class="grid">${items.map(p=>{n++;const num='N°'+String(n).padStart(2,'0');
        const badge=p.visual==='badge';
        const todo=/TODO/.test(p.line);
        const line=p.line.replace(/\s*TODO:.*$/,'');
        return `<a class="card ${p.feature?'feat':''} ${badge?'badge':''}"${p.hue?` style="--h:${p.hue};--t:${p.tint}"`:''} href="${(window.CASES&&CASES[p.slug])?(window.ASSET_BASE??'../../')+'case.html?p='+esc(p.slug):'#'+esc(p.slug)}" data-v="${p.visual}" aria-label="${esc(p.title)}">
          <div class="vis">${g.id==='client'?'<span class="nda">Client work · details limited</span>':''}${visual(p)}</div>
          <div class="txt">
            <span class="label">${num} · ${esc(g.name.split(' ')[0])}${p.year?' · '+p.year:''}</span>
            <h4>${esc(p.title)}</h4>
            <p>${esc(line)}</p>
            ${p.role?`<span class="role">${esc(p.role)}</span>`:''}
            ${p.tags?`<div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
            ${todo?'<span class="todo">Details to add</span>':badge?`<span class="role">${esc(p.meta||'')}</span>`:`<span class="acts"><span class="open"><i>→</i>Open case study</span>${p.site?`<span class="site" role="link" tabindex="0" data-href="${esc(p.site)}">Visit live site ↗</span>`:''}</span>`}
          </div></a>`}).join('')}</div></div>`}).join('');

  /* filter */
  const filter=document.getElementById('filter'),pill=filter.querySelector('i');
  const opts=[['all','All',PROJECTS.length]].concat(GROUPS.map(g=>[g.id,g.name.split(' ')[0],PROJECTS.filter(p=>p.group===g.id).length]));
  filter.insertAdjacentHTML('beforeend',opts.map((o,i)=>`<button data-f="${o[0]}" aria-pressed="${i===0}">${o[1]}<span>${String(o[2]).padStart(2,'0')}</span></button>`).join(''));
  const btns=[...filter.querySelectorAll('button')];
  const place=b=>{pill.style.width=b.offsetWidth+'px';pill.style.transform='translateX('+(b.offsetLeft-4)+'px)'};
  const count=document.getElementById('count');
  btns.forEach(b=>b.addEventListener('click',()=>{
    btns.forEach(x=>x.setAttribute('aria-pressed',x===b));place(b);
    const f=b.dataset.f;let c=0;
    document.querySelectorAll('.grp').forEach(g=>{const show=f==='all'||g.dataset.g===f;g.hidden=!show;if(show){c+=g.querySelectorAll('.card').length;g.querySelectorAll('.card').forEach((el,i)=>{el.classList.remove('in');setTimeout(()=>el.classList.add('in'),60+i*70)})}});
    count.textContent=String(c).padStart(2,'0');
  }));
  count.textContent=String(PROJECTS.length).padStart(2,'0');
  requestAnimationFrame(()=>place(btns[0]));addEventListener('resize',()=>place(btns.find(b=>b.getAttribute('aria-pressed')==='true')));
  document.fonts&&document.fonts.ready.then(()=>place(btns.find(b=>b.getAttribute('aria-pressed')==='true')));

  /* reveal */
  if(window.OrbitWord)groupsEl.querySelectorAll('.ofx canvas').forEach(c=>OrbitWord(c));
  groupsEl.addEventListener('click',e=>{const l=e.target.closest('.site');if(!l)return;e.preventDefault();e.stopPropagation();window.open(l.dataset.href,'_blank','noopener')});
  groupsEl.addEventListener('keydown',e=>{const l=e.target.closest('.site');if(l&&e.key==='Enter'){e.preventDefault();e.stopPropagation();window.open(l.dataset.href,'_blank','noopener')}});
  const rev=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target,i=[...el.parentNode.children].indexOf(el);setTimeout(()=>el.classList.add('in'),i*90);rev.unobserve(el)}}),{threshold:.15});
  document.querySelectorAll('.card').forEach(c=>rev.observe(c));

  /* tint rhythm */
  const work=document.getElementById('work');
  const tint=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)work.style.background=`color-mix(in srgb, ${e.target.dataset.tint} 70%, var(--paper))`}),{rootMargin:'-45% 0px -45% 0px'});
  document.querySelectorAll('.grp').forEach(g=>tint.observe(g));
  new IntersectionObserver(es=>{if(!es[0].isIntersecting)work.style.background=''}).observe(work);

  /* video preview on hover */
  document.querySelectorAll('.card').forEach(c=>{const vs=[...c.querySelectorAll('video')];if(!vs.length)return;
    c.addEventListener('mouseenter',()=>{vs.forEach(v=>v.play().then(()=>c.classList.add('playing')).catch(()=>{}))});
    c.addEventListener('mouseleave',()=>{vs.forEach(v=>v.pause());c.classList.remove('playing')})});

  /* follow cursor */
  const cur=document.getElementById('cursor');
  addEventListener('pointermove',e=>{cur.style.setProperty('--x',e.clientX+'px');cur.style.setProperty('--y',e.clientY+'px')},{passive:true});
  document.querySelectorAll('.card').forEach(c=>{
    c.addEventListener('mouseenter',()=>{cur.textContent=c.classList.contains('badge')?'Proof':c.querySelector('video')?'Watch ↗':'Open ↗';cur.classList.add('on')});
    c.addEventListener('mouseleave',()=>cur.classList.remove('on'))});
})();
