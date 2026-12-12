{
  const intro=document.getElementById('intro'),venn=document.getElementById('venn'),vn=document.getElementById('vn');
  const dot=document.getElementById('dot'),hero=document.getElementById('hero'),strip=document.getElementById('strip');
  const cur=document.getElementById('cur'),type=document.getElementById('type');
  const cs=[...vn.querySelectorAll('.c')],c0=vn.querySelector('.c0'),c1=vn.querySelector('.c1'),c2=vn.querySelector('.c2');
  const rings=[...vn.querySelectorAll('circle')],texts=[...vn.querySelectorAll('text')];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  const ss=(a,b,p)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};

  /* Phase 1: draw in, hover picks the circle whose centre is nearest among those under the pointer */
  requestAnimationFrame(()=>venn.classList.add('drawn'));
  const centres=[[430,350],[800,350],[1170,350]];let locked=false;
  const pick=e=>{const r=vn.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1600,y=(e.clientY-r.top)/r.height*700;
    let best=-1,bd=1e9;centres.forEach((c,i)=>{const d=Math.hypot(x-c[0],y-c[1]);if(d<=330&&d<bd){bd=d;best=i}});return best};
  vn.addEventListener('pointermove',e=>{if(locked||e.pointerType!=='mouse')return;const i=pick(e);venn.dataset.on=i<0?'':i;vn.classList.toggle('hot',i>=0)});
  vn.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')venn.dataset.on=''});
  vn.addEventListener('click',e=>{if(e.target.closest('a'))return;if(e.pointerType!=='mouse'){const i=pick(e);venn.dataset.on=venn.dataset.on===String(i)?'':(i<0?'':i)}});

  /* Typed word */
  const words=[['online stores','--hue-coral'],['B2B platforms','--hue-teal'],['mobile apps','--hue-blue'],['brand websites','--hue-violet'],['dashboards','--hue-coral']];
  let typing=false;
  const setHue=v=>{type.style.setProperty('--h','var('+v+')');cur.style.setProperty('--h','var('+v+')')};
  setHue(words[0][1]);
  function startTyping(){
    if(typing||still)return;typing=true;
    let wi=0,ci=words[0][0].length,del=true;
    const tick=()=>{const w=words[wi][0];
      if(del){ci--;type.textContent=w.slice(0,ci);if(ci<=0){del=false;wi=(wi+1)%words.length;setHue(words[wi][1])}setTimeout(tick,45)}
      else{const n=words[wi][0];ci++;type.textContent=n.slice(0,ci);if(ci>=n.length){del=true;cur.classList.add('blink');setTimeout(()=>{cur.classList.remove('blink');tick()},2400)}else setTimeout(tick,85)}};
    cur.classList.add('blink');setTimeout(()=>{cur.classList.remove('blink');tick()},2400);
  }

  /* Scroll story */
  if(still)intro.classList.add('static');
  else{
    let from={x:0,y:0},to={x:0,y:0},dia=1;
    const measure=()=>{
      const keep=c1.style.transform;c1.style.transform='none';hero.style.transform='none';
      const s=intro.querySelector('.intro__stage').getBoundingClientRect(),c=c1.getBoundingClientRect(),k=cur.getBoundingClientRect();
      from={x:c.left-s.left+c.width/2,y:c.top-s.top+c.height/2};to={x:k.left-s.left+k.width/2,y:k.top-s.top+k.height/2};dia=c.width;c1.style.transform=keep;
    };
    const frame=()=>{
      const r=intro.getBoundingClientRect(),p=window.__P!=null?window.__P:clamp(-r.top/(r.height-innerHeight));
      const a=ss(.06,.3,p);
      locked=p>.04;if(locked&&venn.dataset.on!=='1x')venn.dataset.on='';
      c0.style.transform=`translateX(${-a*45}%)`;c2.style.transform=`translateX(${a*45}%)`;
      c0.style.opacity=c2.style.opacity=1-a;
      rings[0].style.opacity=rings[2].style.opacity=1-a;
      rings[0].style.transform=`translateX(${-a*300}px)`;rings[2].style.transform=`translateX(${a*300}px)`;
      texts.forEach(t=>t.style.opacity=1-ss(.04,.18,p));
      venn.querySelector('.venn__say').style.opacity=1-ss(.06,.22,p);venn.querySelector('.venn__hint').style.opacity=1-ss(.02,.12,p);
      const fill=ss(.14,.3,p);c1.querySelector('.g').style.opacity=Math.max(fill,venn.dataset.on==='1'?1:0);c1.querySelector('.g').style.transform='none';
      const shrink=ss(.3,.5,p),sc=1-shrink*(1-18/dia);
      c1.style.transform=`scale(${sc})`;rings[1].style.opacity=1-ss(.26,.36,p);
      c1.style.opacity=1-ss(.47,.52,p);
      const m=ss(.5,.68,p);
      dot.style.setProperty('--dx',(from.x+(to.x-from.x)*m)+'px');
      dot.style.setProperty('--dy',(from.y+(to.y-from.y)*m-Math.sin(m*Math.PI)*70)+'px');
      dot.style.setProperty('--ds',ss(.46,.5,p)*(1-ss(.67,.71,p)));
      const h=ss(.56,.76,p);
      hero.style.opacity=h;hero.style.transform=`translateY(${(1-h)*24}px)`;hero.classList.toggle('live',h>.5);
      cur.style.opacity=ss(.67,.71,p);
      const st=ss(.66,.86,p);strip.style.opacity=st;strip.style.transform=`translateY(${(1-st)*30}px)`;strip.style.pointerEvents=st>.5?'auto':'none';
      if(h>.95)startTyping();
    };
    addEventListener('scroll',()=>requestAnimationFrame(frame),{passive:true});
    addEventListener('resize',()=>{measure();frame()});
    document.fonts.ready.then(()=>{measure();frame()});
    measure();frame();
  }
  const labels={meadow:'Morning meadow',river:'Sabarmati at dusk',kites:'Uttarayan, the kite festival'};
  const tip=document.getElementById('tip');
  PixelScene(document.getElementById('sky'),{onScene:n=>{tip.textContent=labels[n]+' · hover to change'}});
}
