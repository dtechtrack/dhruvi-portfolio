/* Orbitmode hero animation, rebuilt for the portfolio: the wordmark drawn in
   star particles on navy, with a small planet orbiting through it and pushing
   the particles aside. The pointer acts as a second planet.
   Usage: OrbitWord(canvas, {word:'ORBITMODE'}) */
window.OrbitWord=function(cv,opt){
  opt=Object.assign({word:'ORBITMODE'},opt||{});
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,P=[],run=false,t0=performance.now(),ptr=null;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function build(){
    const r=cv.getBoundingClientRect();if(!r.width)return;
    dpr=Math.min(2,devicePixelRatio||1);W=Math.round(r.width);H=Math.round(r.height);cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d');
    let fs=H*.5;c.font=`400 ${fs}px Georgia,"Times New Roman",serif`;
    const tw=c.measureText(opt.word).width;fs=Math.min(fs,fs*(W*.88)/tw);
    c.font=`400 ${fs}px Georgia,"Times New Roman",serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';
    c.fillText(opt.word,W/2,H*.46);
    const d=c.getImageData(0,0,W,H).data,gap=Math.max(2,Math.round(W/420));P=[];
    for(let y=0;y<H;y+=gap)for(let x=0;x<W;x+=gap){if(d[(y*W+x)*4+3]>120){const jx=x+(Math.random()-.5)*gap,jy=y+(Math.random()-.5)*gap;P.push({ox:jx,oy:jy,x:jx,y:jy,vx:0,vy:0,a:.5+Math.random()*.5,s:Math.random()<.08?1.6:1})}}
  }
  function planet(t){const k=(t%9000)/9000*Math.PI*2;return{x:W/2+Math.cos(k)*W*.42,y:H*.46+Math.sin(k*2)*H*.18}}
  function frame(now){
    const t=now-t0,g=ctx.createRadialGradient(W*.5,H*.45,0,W*.5,H*.5,W*.7);
    g.addColorStop(0,'#1F2A86');g.addColorStop(.55,'#121866');g.addColorStop(1,'#090D40');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    const pl=planet(t),srcs=[pl];if(ptr)srcs.push(ptr);const R=Math.max(40,H*.22);
    for(const p of P){
      if(!still){for(const s of srcs){const dx=p.x-s.x,dy=p.y-s.y,dd=dx*dx+dy*dy;if(dd<R*R){const d=Math.sqrt(dd)||1,f=(1-d/R)*2.4;p.vx+=dx/d*f;p.vy+=dy/d*f}}
        p.vx+=(p.ox-p.x)*.05;p.vy+=(p.oy-p.y)*.05;p.vx*=.84;p.vy*=.84;p.x+=p.vx;p.y+=p.vy}
      ctx.fillStyle=`rgba(196,219,255,${p.a})`;ctx.fillRect(p.x,p.y,p.s,p.s);
    }
    if(!still){ /* planet with ring */
      ctx.save();ctx.translate(pl.x,pl.y);const pr=Math.max(5,H*.035);
      const pg=ctx.createRadialGradient(-pr*.4,-pr*.4,0,0,0,pr);pg.addColorStop(0,'#8EC5FF');pg.addColorStop(1,'#4855C1');
      ctx.fillStyle=pg;ctx.beginPath();ctx.arc(0,0,pr,0,7);ctx.fill();
      ctx.strokeStyle='rgba(142,197,255,.8)';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,0,pr*2,pr*.6,-.4,0,7);ctx.stroke();ctx.restore();
    }
    if(run)requestAnimationFrame(frame);
  }
  function start(){if(run)return;run=true;requestAnimationFrame(frame)}
  build();
  if(still){frame(performance.now());}
  else new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run){run=false;start()}}).observe(cv);
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();ptr={x:e.clientX-r.left,y:e.clientY-r.top}});
  cv.addEventListener('pointerleave',()=>ptr=null);
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();if(still)frame(performance.now())},150)});
  (document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{build()});
};
