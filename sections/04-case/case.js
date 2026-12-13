/* Case study renderer. Reads ?p=<slug>, merges PROJECTS (card) with CASES (story). */
/* always open a case study at the very top, with no smooth scroll from where the last page was */
const toTop=()=>{const h=document.documentElement,b=h.style.scrollBehavior;h.style.scrollBehavior='auto';window.scrollTo(0,0);h.style.scrollBehavior=b};
if('scrollRestoration' in history)history.scrollRestoration='manual';
const runCase=()=>{
  const A=(window.ASSET_BASE??'../../')+'assets/work/';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slug=new URLSearchParams(location.search).get('p')||'orbitmode-media';
  const list=PROJECTS.filter(p=>CASES[p.slug]);
  const P=PROJECTS.find(p=>p.slug===slug)||list[0], C=CASES[P.slug]||{};
  const G=GROUPS.find(g=>g.id===P.group);
  const idx=PROJECTS.indexOf(P), num='N°'+String(idx+1).padStart(2,'0');
  document.title=P.title+' · Case study · Dhruvi Topiya';
  const root=document.getElementById('cs');
  if(C.locked&&!C.__open){lockGate(P,G,C,root,runCase);return}
  root.style.setProperty('--h',P.hue||`var(--hue-${G.hue})`);root.style.setProperty('--t',P.tint||`var(--tint-${G.hue})`);
  let sec=0;const L=t=>`<span class="label cs__lab"><i>${String.fromCharCode(65+sec++)}</i>${t}</span>`;
  const hex=h=>{const n=parseInt(h.slice(1),16);const r=n>>16,g=n>>8&255,b=n&255;return (r*299+g*587+b*114)/1000>150};
  const node=(x,d)=>`<li><span class="d${Math.min(d,2)}">${esc(x[0])}</span>${x[1]&&x[1].length?`<ul>${x[1].map(c=>node(c,d+1)).join('')}</ul>`:''}</li>`;
  const out=[];

  /* hero */
  out.push(`<section class="cs__hero wrap">
    <a class="cs__back" href="index.html#work"><span>←</span> All work</a>
    <span class="label">${num} · ${esc(G.name)}${P.year?' · '+P.year:''}</span>
    <h1>${esc(P.title)}</h1>
    <p class="cs__line">${esc(P.line)}</p>
    ${P.site?`<a class="cs__site" href="${esc(P.site)}" target="_blank" rel="noopener">Visit live site <span>${esc(P.site.replace(/^https?:\/\//,''))} ↗</span></a>`:''}
    <dl class="cs__meta">${(C.meta||[]).map(m=>`<div><dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd></div>`).join('')}${P.site?`<div><dt>Live site</dt><dd><a href="${esc(P.site)}" target="_blank" rel="noopener">${esc(P.site.replace(/^https?:\/\//,''))} ↗</a></dd></div>`:''}</dl>
    ${P.group==='client'?'<p class="cs__nda"><i></i>Client work. Shared within the client agreement, some details are limited.</p>':''}
  </section>`);
  if(C.hero&&!C.video&&window.WORK_VISUAL)out.push(`<div class="wrap"><div class="card in cs__visual"><div class="vis">${WORK_VISUAL(Object.assign({},P,C.hero,{quote:null}))}</div></div></div>`);
  if(C.video)out.push(`<div class="wrap"><figure class="cs__video"><div class="br__bar"><i></i><i></i><i></i><span>${esc(C.video.url||'')}</span></div><video src="${A+C.video.src}" poster="${C.video.poster?A+C.video.poster:''}" controls muted playsinline preload="metadata"></video><figcaption>${esc(C.video.cap||'')}</figcaption></figure></div>`);

  /* flow: the journey designed, as a numbered chain */
  if(C.flow)out.push(`<section class="cs__flow wrap rv"><span class="label">${esc(C.flow.label)}</span><ol>${C.flow.steps.map((s,i)=>`<li style="--i:${i}"><i>${String(i+1).padStart(2,'0')}</i>${esc(s)}</li>`).join('')}</ol></section>`);
  /* stats */
  if(C.stats)out.push(`<section class="cs__stats wrap">${C.stats.map(s=>`<div class="rv"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</section>`);

  /* overview */
  if(C.overview)out.push(`<section class="cs__sec wrap rv">${L('Overview')}<p class="cs__big">${esc(C.overview)}</p></section>`);

  /* story tabs */
  if(C.story){const k=Object.keys(C.story);
    out.push(`<section class="cs__sec wrap">${L('The story')}
      <div class="tabs" role="tablist">${k.map((t,i)=>`<button role="tab" aria-selected="${i===0}" data-i="${i}"><small>0${i+1}</small>${esc(t)}</button>`).join('')}<span class="tabs__ink"></span></div>
      <div class="tabp">${k.map((t,i)=>`<div class="tabp__p${i===0?' on':''}" role="tabpanel"><h3>${esc(t)}</h3><ul>${C.story[t].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
    </section>`);}

  /* journey: a game-style level map, a small white pixel sports bike rides the path as you scroll */
  if(C.journey){const J=C.journey,n=J.levels.length;
    out.push(`<section class="cs__sec wrap">${L('The journey')}<h2 class="cs__h">${esc(J.title)}</h2>
      <div class="jy" id="jy" style="--n:${n}">
        <div class="jy__hud"><span class="jy__lv">Level <b id="jylv">1</b>/${n}</span><span class="jy__xp"><i id="jyxp"></i></span><span class="jy__st" id="jyst">Start</span></div>
        <div class="jy__map"><svg class="jy__svg" aria-hidden="true"><path class="jy__trail"/><path class="jy__done"/></svg>
          ${J.levels.map((l,i)=>`<div class="jy__lvl" data-i="${i}"><span class="jy__node"><b>${i+1}</b><em>★</em></span><div class="jy__card"><small>Level ${String(i+1).padStart(2,'0')}</small><h4>${esc(l[0])}</h4><p>${esc(l[1])}</p><span class="jy__tools">${l[2].map(t=>`<i>${esc(t)}</i>`).join('')}</span></div></div>`).join('')}
          <div class="jy__goal"><span>🏁</span><b>${esc(J.goal)}</b><small>All levels cleared</small></div>
          <div class="jy__kite jy__bike" id="jykite"><svg viewBox="0 0 22 12" shape-rendering="crispEdges"><rect x="15" y="0" width="1" height="1" fill="#1E2330"/><rect x="16" y="0" width="1" height="1" fill="#1E2330"/><rect x="14" y="1" width="1" height="1" fill="#1E2330"/><rect x="15" y="1" width="1" height="1" fill="#FFFFFF"/><rect x="16" y="1" width="1" height="1" fill="#FFFFFF"/><rect x="17" y="1" width="1" height="1" fill="#1E2330"/><rect x="2" y="2" width="1" height="1" fill="#1E2330"/><rect x="13" y="2" width="1" height="1" fill="#1E2330"/><rect x="14" y="2" width="1" height="1" fill="#FFFFFF"/><rect x="15" y="2" width="1" height="1" fill="#FFFFFF"/><rect x="16" y="2" width="1" height="1" fill="#FFFFFF"/><rect x="17" y="2" width="1" height="1" fill="#1E2330"/><rect x="2" y="3" width="1" height="1" fill="#1E2330"/><rect x="3" y="3" width="1" height="1" fill="#1E2330"/><rect x="12" y="3" width="1" height="1" fill="#1E2330"/><rect x="13" y="3" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="3" width="1" height="1" fill="#FFFFFF"/><rect x="15" y="3" width="1" height="1" fill="#FFFFFF"/><rect x="16" y="3" width="1" height="1" fill="#FFFFFF"/><rect x="17" y="3" width="1" height="1" fill="#FFFFFF"/><rect x="18" y="3" width="1" height="1" fill="#1E2330"/><rect x="2" y="4" width="1" height="1" fill="#1E2330"/><rect x="3" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="4" y="4" width="1" height="1" fill="#1E2330"/><rect x="5" y="4" width="1" height="1" fill="#1E2330"/><rect x="6" y="4" width="1" height="1" fill="#1E2330"/><rect x="7" y="4" width="1" height="1" fill="#1E2330"/><rect x="8" y="4" width="1" height="1" fill="#1E2330"/><rect x="9" y="4" width="1" height="1" fill="#1E2330"/><rect x="10" y="4" width="1" height="1" fill="#1E2330"/><rect x="11" y="4" width="1" height="1" fill="#1E2330"/><rect x="12" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="13" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="15" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="16" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="17" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="18" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="19" y="4" width="1" height="1" fill="#1E2330"/><rect x="3" y="5" width="1" height="1" fill="#1E2330"/><rect x="4" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="5" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="6" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="7" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="8" y="5" width="1" height="1" fill="#E5533D"/><rect x="9" y="5" width="1" height="1" fill="#E5533D"/><rect x="10" y="5" width="1" height="1" fill="#E5533D"/><rect x="11" y="5" width="1" height="1" fill="#E5533D"/><rect x="12" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="13" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="15" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="16" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="17" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="18" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="19" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="20" y="5" width="1" height="1" fill="#1E2330"/><rect x="3" y="6" width="1" height="1" fill="#1E2330"/><rect x="4" y="6" width="1" height="1" fill="#1E2330"/><rect x="5" y="6" width="1" height="1" fill="#1E2330"/><rect x="6" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="7" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="8" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="9" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="10" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="11" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="12" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="13" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="15" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="16" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="17" y="6" width="1" height="1" fill="#1E2330"/><rect x="18" y="6" width="1" height="1" fill="#1E2330"/><rect x="19" y="6" width="1" height="1" fill="#1E2330"/><rect x="20" y="6" width="1" height="1" fill="#1E2330"/><rect x="2" y="7" width="1" height="1" fill="#1E2330"/><rect x="3" y="7" width="1" height="1" fill="#1E2330"/><rect x="4" y="7" width="1" height="1" fill="#1E2330"/><rect x="5" y="7" width="1" height="1" fill="#1E2330"/><rect x="6" y="7" width="1" height="1" fill="#1E2330"/><rect x="8" y="7" width="1" height="1" fill="#1E2330"/><rect x="9" y="7" width="1" height="1" fill="#1E2330"/><rect x="10" y="7" width="1" height="1" fill="#1E2330"/><rect x="11" y="7" width="1" height="1" fill="#1E2330"/><rect x="12" y="7" width="1" height="1" fill="#1E2330"/><rect x="13" y="7" width="1" height="1" fill="#1E2330"/><rect x="15" y="7" width="1" height="1" fill="#1E2330"/><rect x="16" y="7" width="1" height="1" fill="#1E2330"/><rect x="17" y="7" width="1" height="1" fill="#1E2330"/><rect x="18" y="7" width="1" height="1" fill="#1E2330"/><rect x="19" y="7" width="1" height="1" fill="#1E2330"/><rect x="1" y="8" width="1" height="1" fill="#1E2330"/><rect x="2" y="8" width="1" height="1" fill="#5A6072"/><rect x="3" y="8" width="1" height="1" fill="#5A6072"/><rect x="4" y="8" width="1" height="1" fill="#5A6072"/><rect x="5" y="8" width="1" height="1" fill="#5A6072"/><rect x="6" y="8" width="1" height="1" fill="#5A6072"/><rect x="7" y="8" width="1" height="1" fill="#1E2330"/><rect x="14" y="8" width="1" height="1" fill="#1E2330"/><rect x="15" y="8" width="1" height="1" fill="#5A6072"/><rect x="16" y="8" width="1" height="1" fill="#5A6072"/><rect x="17" y="8" width="1" height="1" fill="#5A6072"/><rect x="18" y="8" width="1" height="1" fill="#5A6072"/><rect x="19" y="8" width="1" height="1" fill="#5A6072"/><rect x="20" y="8" width="1" height="1" fill="#1E2330"/><rect x="1" y="9" width="1" height="1" fill="#1E2330"/><rect x="2" y="9" width="1" height="1" fill="#5A6072"/><rect x="3" y="9" width="1" height="1" fill="#5A6072"/><rect x="4" y="9" width="1" height="1" fill="#FFFFFF"/><rect x="5" y="9" width="1" height="1" fill="#5A6072"/><rect x="6" y="9" width="1" height="1" fill="#5A6072"/><rect x="7" y="9" width="1" height="1" fill="#1E2330"/><rect x="14" y="9" width="1" height="1" fill="#1E2330"/><rect x="15" y="9" width="1" height="1" fill="#5A6072"/><rect x="16" y="9" width="1" height="1" fill="#5A6072"/><rect x="17" y="9" width="1" height="1" fill="#FFFFFF"/><rect x="18" y="9" width="1" height="1" fill="#5A6072"/><rect x="19" y="9" width="1" height="1" fill="#5A6072"/><rect x="20" y="9" width="1" height="1" fill="#1E2330"/><rect x="1" y="10" width="1" height="1" fill="#1E2330"/><rect x="2" y="10" width="1" height="1" fill="#5A6072"/><rect x="3" y="10" width="1" height="1" fill="#5A6072"/><rect x="4" y="10" width="1" height="1" fill="#5A6072"/><rect x="5" y="10" width="1" height="1" fill="#5A6072"/><rect x="6" y="10" width="1" height="1" fill="#5A6072"/><rect x="7" y="10" width="1" height="1" fill="#1E2330"/><rect x="14" y="10" width="1" height="1" fill="#1E2330"/><rect x="15" y="10" width="1" height="1" fill="#5A6072"/><rect x="16" y="10" width="1" height="1" fill="#5A6072"/><rect x="17" y="10" width="1" height="1" fill="#5A6072"/><rect x="18" y="10" width="1" height="1" fill="#5A6072"/><rect x="19" y="10" width="1" height="1" fill="#5A6072"/><rect x="20" y="10" width="1" height="1" fill="#1E2330"/><rect x="2" y="11" width="1" height="1" fill="#1E2330"/><rect x="3" y="11" width="1" height="1" fill="#1E2330"/><rect x="4" y="11" width="1" height="1" fill="#1E2330"/><rect x="5" y="11" width="1" height="1" fill="#1E2330"/><rect x="6" y="11" width="1" height="1" fill="#1E2330"/><rect x="15" y="11" width="1" height="1" fill="#1E2330"/><rect x="16" y="11" width="1" height="1" fill="#1E2330"/><rect x="17" y="11" width="1" height="1" fill="#1E2330"/><rect x="18" y="11" width="1" height="1" fill="#1E2330"/><rect x="19" y="11" width="1" height="1" fill="#1E2330"/></svg><i class="jy__dust"></i></div>
        </div>
      </div></section>`);}

  /* process stepper */
  if(C.steps)out.push(`<section class="cs__sec wrap cs__proc">${L('Process')}
    <div class="proc"><div class="proc__side"><h2>How it came together</h2><p>${C.steps.length} steps, in order.</p><div class="proc__bar"><i id="pbar"></i></div></div>
    <ol class="proc__list">${C.steps.map((s,i)=>`<li class="rv"><span>${String(i+1).padStart(2,'0')}</span><div><h4>${esc(s[0])}</h4><p>${esc(s[1])}</p></div></li>`).join('')}</ol></div>
  </section>`);

  /* problem to solution pairs */
  if(C.pairs)out.push(`<section class="cs__sec wrap">${L('Problems and solutions')}<h2 class="cs__h">${esc(C.pairsTitle||'What got in the way, and the fix')}</h2>
    <div class="pairs">${C.pairs.map((x,i)=>`<div class="pr rv"><span class="pr__n">${String(i+1).padStart(2,'0')}</span><div class="pr__p"><small>Problem</small><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div><i class="pr__ar">→</i><div class="pr__s"><small>Solution</small><b>${esc(x[2])}</b><p>${esc(x[3])}</p></div></div>`).join('')}</div>
  </section>`);

  /* information architecture */
  if(C.sitemap)out.push(`<section class="cs__sec wrap">${L('Information architecture')}<h2 class="cs__h">${esc(C.sitemapTitle||'How the app is organised')}</h2>
    ${C.sitemap.trees?`<div class="trees">${C.sitemap.trees.map(t=>`<div class="tr rv${t.wide?' w':''}"><span class="label">${esc(t.title)}</span><div class="tr__sc"><ul class="tree">${node(t.tree,0)}</ul></div></div>`).join('')}</div>`:`<div class="ia rv"><div class="ia__root">${esc(C.sitemap.root)}</div><div class="ia__cols">${C.sitemap.branches.map(b=>`<div class="ia__col"><b>${esc(b[0])}</b>${b[1].map(x=>`<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div></div>`}
  </section>`);

  /* compare */
  if(C.compare)out.push(`<section class="cs__sec wrap">${L('Proof of accuracy')}<h2 class="cs__h">${esc(C.compare.title)}</h2>
    <div class="pair"><figure class="rv"><img src="${A+C.compare.a.img}" alt="" loading="lazy"><figcaption><span>Before</span>${esc(C.compare.a.cap)}</figcaption></figure><span class="pair__eq">=</span><figure class="rv"><img src="${A+C.compare.b.img}" alt="" loading="lazy"><figcaption><span>After</span>${esc(C.compare.b.cap)}</figcaption></figure></div>
  </section>`);

  /* style guide */
  if(C.style){const s=C.style;
    out.push(`<section class="cs__sec wrap">${L('Style guide')}<h2 class="cs__h">The brand, as used</h2><p class="cs__note">${esc(s.note||'')}</p>
      <div class="sg">
        <div class="sg__col"><span class="label">Colour</span><div class="sg__sw">${s.colours.map(c=>`<button class="sw rv" style="--c:${c[1]}" data-hex="${c[1]}"><i class="${hex(c[1])?'lt':''}">Aa</i><b>${esc(c[0])}</b><code>${c[1]}</code><small>${esc(c[2])}</small></button>`).join('')}</div>
          ${s.gradient?`<div class="sg__grad" style="background:${s.gradient}"><span>Accent gradient</span></div>`:''}</div>
        ${s.fonts?`<div class="sg__col"><span class="label">Typography</span>${s.fonts.map(f=>`<div class="ty rv"><i style="font-family:${f[3]};font-weight:${f[4]}">Aa</i><div><small>${esc(f[0])}</small><b>${esc(f[1])}</b><p>${esc(f[2])}</p></div></div>`).join('')}</div>`:''}
        ${s.traits?`<div class="sg__traits">${s.traits.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
      </div></section>`);}

  /* gallery */
  if(C.gallery)out.push(`<section class="cs__sec wrap">${L(C.galleryLabel||'Gallery')}<div class="gal n${C.gallery.length===4?2:Math.min(C.gallery.length,3)}"${C.galleryRatio?` style="--ar:${C.galleryRatio}"`:''}>${C.gallery.map(g=>`<figure class="rv${g.wide?' w':''}">${g.video?`<video src="${A+g.video}" poster="${A+g.poster}" autoplay muted loop playsinline></video>`:`<img src="${A+g.img}" alt="${esc(g.cap)}" loading="lazy"${g.fit?` style="object-fit:${g.fit};max-height:none;background:var(--t);padding:4%"`:''}>`}<figcaption>${esc(g.cap)}</figcaption></figure>`).join('')}</div></section>`);

  /* quote */
  if(C.quote)out.push(`<section class="cs__sec wrap">${L('Client feedback')}<figure class="cq rv"><blockquote>“${esc(C.quote.text)}”</blockquote><figcaption><b>${esc(C.quote.by)}</b><span>${esc(C.quote.role||'')}</span></figcaption>${C.quote.img?`<img src="${A+C.quote.img}" alt="Client feedback email, details hidden" loading="lazy">`:''}</figure></section>`);

  /* contribution + learnings */
  if(C.did||C.learned)out.push(`<section class="cs__sec wrap">${L('Role and takeaways')}<div class="two">
    ${C.did?`<div class="rv"><h3>What I did</h3><ul class="ticks">${C.did.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
    ${C.learned?`<div class="rv"><h3>What I learned</h3><ol class="learn">${C.learned.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`:''}
  </div></section>`);

  /* next */
  const nx=list[(list.indexOf(P)+1)%list.length];
  if(nx&&nx!==P){const g2=GROUPS.find(g=>g.id===nx.group);
    out.push(`<a class="cs__next" href="case.html?p=${nx.slug}" style="--h:${nx.hue||`var(--hue-${g2.hue})`};--t:${nx.tint||`var(--tint-${g2.hue})`}"><div class="wrap"><span class="label">Next case study</span><b>${esc(nx.title)}</b><p>${esc(nx.line)}</p><i>→</i></div></a>`);}

  root.innerHTML=out.join('');
  if(C.__urls)root.querySelectorAll('[src*="__enc/"],[poster*="__enc/"],[href*="__enc/"]').forEach(el=>['src','poster','href'].forEach(k=>{const v=el.getAttribute(k);if(v&&v.includes('__enc/')){const id=v.split('__enc/')[1];if(C.__urls[id])el.setAttribute(k,C.__urls[id])}}));

  /* behaviour */
  const jy=root.querySelector('#jy');
  if(jy){const map=jy.querySelector('.jy__map'),svg=map.querySelector('svg'),trail=svg.querySelector('.jy__trail'),done=svg.querySelector('.jy__done'),kite=jy.querySelector('#jykite'),lv=[...map.querySelectorAll('.jy__lvl')],goal=map.querySelector('.jy__goal');
    let len=0,pts=[];
    const layout=()=>{const w=map.clientWidth,mob=w<640;let y=40;pts=[];
      lv.forEach((el,i)=>{const side=mob?0:i%2;el.classList.toggle('r',side===1);el.style.top=y+'px';const nx=mob?28:(side?w*.62:w*.38);pts.push([nx,y+30]);el.style.setProperty('--nx',nx+'px');y+=el.offsetHeight+(mob?36:64)});
      goal.style.top=y+'px';const gx=mob?28:w*.5;pts.push([gx,y+30]);goal.style.setProperty('--nx',gx+'px');y+=goal.offsetHeight+20;
      map.style.height=y+'px';svg.setAttribute('viewBox',`0 0 ${w} ${y}`);svg.setAttribute('width',w);svg.setAttribute('height',y);
      let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i],m=(y0+y1)/2;d+=` C${x0},${m} ${x1},${m} ${x1},${y1}`}
      trail.setAttribute('d',d);done.setAttribute('d',d);len=done.getTotalLength();done.style.strokeDasharray=len;f()};
    const lvEl=jy.querySelector('#jylv'),xp=jy.querySelector('#jyxp'),st=jy.querySelector('#jyst');
    const f=()=>{if(!len)return;const r=map.getBoundingClientRect(),v=innerHeight*.55;const p=Math.min(1,Math.max(0,(v-r.top-pts[0][1])/(pts[pts.length-1][1]-pts[0][1])));
      done.style.strokeDashoffset=len*(1-p);const pt=done.getPointAtLength(len*p),pt2=done.getPointAtLength(Math.min(len,len*p+2));
      const dx=pt2.x-pt.x,dy=pt2.y-pt.y,dir=dx<-.05?-1:1,ang=Math.max(-22,Math.min(22,Math.atan2(dy,Math.abs(dx)||.001)*57.3*.35));kite.style.transform=`translate(${pt.x}px,${pt.y}px) scaleX(${dir}) rotate(${ang}deg)`;
      let c=0;lv.forEach((el,i)=>{const on=pts[i][1]<=pt.y+2;el.classList.toggle('on',on);if(on)c=i+1});goal.classList.toggle('on',p>=.995);
      lvEl.textContent=Math.max(1,Math.min(lv.length,c||1));xp.style.transform=`scaleX(${p})`;st.textContent=p>=.995?'Campaign live':c?'Cleared '+c:'Start'};
    addEventListener('scroll',f,{passive:true});addEventListener('resize',layout);requestAnimationFrame(layout);(document.fonts&&document.fonts.ready||Promise.resolve()).then(layout);}
  if(window.OrbitWord)root.querySelectorAll('.ofx canvas').forEach(c=>OrbitWord(c));
  const tabs=root.querySelector('.tabs');
  if(tabs){const bs=[...tabs.querySelectorAll('button')],ps=[...root.querySelectorAll('.tabp__p')],ink=tabs.querySelector('.tabs__ink');
    const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-selected',j===i));ps.forEach((p,j)=>p.classList.toggle('on',j===i));ink.style.width=bs[i].offsetWidth+'px';ink.style.transform=`translateX(${bs[i].offsetLeft}px)`};
    bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));requestAnimationFrame(()=>set(0));addEventListener('resize',()=>set(bs.findIndex(b=>b.getAttribute('aria-selected')==='true')));}
  root.querySelectorAll('.sw').forEach(b=>b.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.hex);b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),900)}));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  root.querySelectorAll('.rv').forEach(el=>io.observe(el));
  const list2=root.querySelector('.proc__list'),bar=root.querySelector('#pbar');
  if(list2){const f=()=>{const r=list2.getBoundingClientRect(),v=innerHeight*.6;const p=Math.min(1,Math.max(0,(v-r.top)/r.height));bar.style.transform=`scaleY(${p})`;
    list2.querySelectorAll('li').forEach(li=>li.classList.toggle('now',li.getBoundingClientRect().top<v))};addEventListener('scroll',f,{passive:true});f();}
  const vids=[...root.querySelectorAll('.cs__visual video')];
  if(vids.length){const c=root.querySelector('.cs__visual');c.addEventListener('mouseenter',()=>vids.forEach(v=>v.play().then(()=>c.classList.add('playing')).catch(()=>{})));c.addEventListener('mouseleave',()=>{vids.forEach(v=>v.pause());c.classList.remove('playing')});}
};
runCase();toTop();addEventListener('load',toTop);

/* Password gate for protected case studies. The case is AES-GCM encrypted with a key derived from the code (PBKDF2, SHA-256). */
function lockGate(P,G,C,root,again){
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const BASE=window.ASSET_BASE??'../../';
  const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const open=async code=>{
    const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(C.kdf.salt),iterations:C.kdf.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
    const dec=async u8=>new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u8.slice(0,12)},key,u8.slice(12)));
    const D=JSON.parse(new TextDecoder().decode(await dec(b64(C.data))));
    D.__urls={};
    await Promise.all(Object.entries(D.__files||{}).map(async([id,f])=>{const r=await fetch(BASE+f.file);const raw=f.enc==='b64'?b64((await r.text()).trim()):new Uint8Array(await r.arrayBuffer());const u=await dec(raw);D.__urls[id]=URL.createObjectURL(new Blob([u],{type:f.type}))}));
    D.__open=true;return D;
  };
  root.innerHTML=`<section class="lk wrap">
    <a class="cs__back" href="index.html#work"><span>←</span> All work</a>
    <div class="lk__box">
      <span class="lk__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg></span>
      <span class="label">${esc(G.name)} · Protected case study</span>
      <h1>${esc(P.title)}</h1>
      <p class="lk__line">${esc(P.line)} Enter the 6-digit code to view this case study.</p>
      <form class="lk__form" autocomplete="off">
        <div class="lk__digits">${Array.from({length:6},(_,i)=>`<input inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit ${i+1}">`).join('')}</div>
        <button class="lk__go" type="submit">Unlock case study</button>
        <p class="lk__msg" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>`;
  const ins=[...root.querySelectorAll('.lk__digits input')],form=root.querySelector('.lk__form'),msg=root.querySelector('.lk__msg'),btn=root.querySelector('.lk__go');
  ins.forEach((el,i)=>{
    el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'').slice(-1);if(el.value&&ins[i+1])ins[i+1].focus();if(ins.every(x=>x.value))form.requestSubmit()});
    el.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!el.value&&ins[i-1]){ins[i-1].focus();ins[i-1].value=''}});
    el.addEventListener('paste',e=>{const d=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,6);if(!d)return;e.preventDefault();d.split('').forEach((c,j)=>{if(ins[j])ins[j].value=c});(ins[d.length]||ins[5]).focus();if(d.length===6)form.requestSubmit()});
  });
  const go=async code=>{btn.disabled=true;msg.className='lk__msg';msg.textContent='Checking…';
    try{const D=await open(code);CASES[P.slug]=D;again();toTop()}
    catch(e){msg.className='lk__msg err';msg.textContent='That code is not right. Try again.';root.querySelector('.lk__box').classList.remove('shake');void root.offsetWidth;root.querySelector('.lk__box').classList.add('shake');ins.forEach(x=>x.value='');ins[0].focus();}
    btn.disabled=false};
  form.addEventListener('submit',e=>{e.preventDefault();const code=ins.map(x=>x.value).join('');if(code.length<6){msg.className='lk__msg err';msg.textContent='Enter all 6 digits.';return}go(code)});
  ins[0].focus();
  /* never keep it unlocked: a page restored from the back/forward cache reloads into the gate */
  addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
  addEventListener('pagehide',()=>{root.innerHTML=''});
}
