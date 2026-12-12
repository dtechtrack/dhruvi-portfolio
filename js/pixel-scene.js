/* ==========================================================================
   Pixel scene · soft, natural pixel-art landscapes.
   Scenes: meadow (morning hills and flowers), river (Sabarmati at dusk, lanterns),
   kites (Uttarayan over pastel rooftops). Hover the strip to change scene with a
   pixel dissolve. Click or tap to launch a kite or a lantern. Top edge fades into the page.
   Usage: PixelScene(canvas,{scenes:['meadow','river','kites'],cell:7,onScene:name=>{}})
   ========================================================================== */
window.PixelScene=function(cv,opt){
  opt=opt||{};
  const ctx=cv.getContext('2d');
  const C=opt.cell||7,G=1;
  const names=opt.scenes||['meadow','river','kites'];
  let W,H,cols,rows,buf,old,t=0,run=true,last=0,cur=0,prev=-1,mix=1,mixStart=0;
  let kites=[],lanterns=[],flies=[],clouds=[],seedFlowers=[],trees=[],houses=[];
  const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
  const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const lerp=(a,b,f)=>{const x=hx(a),y=hx(b);return 'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*f)).join(',')+')'};
  const KC=['#F2785C','#3FB6A8','#5B7FE8','#A56FDB','#F2C14E','#F07AA0'];
  function build(){
    const r=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
    W=Math.max(1,r.width);H=Math.max(1,r.height);cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    cols=Math.ceil(W/C);rows=Math.ceil(H/C);buf=new Array(cols*rows);old=new Array(cols*rows);
    seedFlowers=[];for(let i=0;i<cols*.85;i++)seedFlowers.push({x:Math.floor(rnd(i+11)*cols),y:rnd(i+23),c:['#F5A7BE','#F8D66D','#C8A8EE','#F59A84','#FFFFFF','#F5A7BE'][i%6],tw:rnd(i+5)>.7});
    trees=[];let x=Math.floor(rnd(3)*12)+4;while(x<cols){trees.push({x,r:3+Math.floor(rnd(x)*3)});x+=16+Math.floor(rnd(x+1)*22)}
    houses=[];x=0;let i=0;while(x<cols){const w=6+Math.floor(rnd(i+31)*7),h=5+Math.floor(rnd(i+37)*7);houses.push({x,w,h,c:['#F6E3C6','#F4CFC6','#D3ECE3','#E6DDF5','#FBEAD0'][i%5],tank:rnd(i+41)>.55,temple:rnd(i+43)>.9,tree:rnd(i+47)>.6});x+=w+(rnd(i+53)>.6?3:1);i++}
    clouds=[0,1,2].map(i=>({x:rnd(i+90)*cols,y:rows*(.08+rnd(i+91)*.18),w:7+Math.floor(rnd(i+92)*8),s:.03+rnd(i+93)*.04}));
    if(!kites.length)for(let k=0;k<9;k++)kites.push(newKite((k+.4+rnd(k+21)*.3)/9*cols,k));
    if(!lanterns.length)for(let l=0;l<12;l++)lanterns.push(newLantern(l,true));
    if(!flies.length)for(let f=0;f<3;f++)flies.push({ph:rnd(f+70)*6,c:['#F59A84','#9DB4F5','#F8D66D'][f]});
  }
  function newKite(x,k){return{x,ax:x+(rnd(k+5)-.5)*10,y:rows*(.12+rnd(k+31)*.28),c:KC[k%KC.length],ph:rnd(k+41)*6,sp:.6+rnd(k+51)*.7,k}}
  function newLantern(l,init){return{x:rnd(l*7+t)*cols,y:init?rows*(.15+rnd(l+301)*.5):rows*.66,s:.05+rnd(l+302+t)*.06,ph:rnd(l)*6}}
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<cols&&y>=0&&y<rows)buf[x+y*cols]=c};
  const disc=(cx,cy,r,c,edge)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=x*x+y*y;if(d<=r*r)set(cx+x,cy+y,edge&&d>(r-1)*(r-1)?edge:c)}};
  const sky=(top,bot,until)=>{for(let y=0;y<rows;y++){const c=lerp(top,bot,Math.min(1,y/until));for(let x=0;x<cols;x++)buf[x+y*cols]=c}};
  const cloud=(c,col)=>{c.x=(c.x+c.s)%(cols+20);const x0=c.x-10,y0=Math.round(c.y);for(let i=0;i<c.w;i++){set(x0+i,y0,col);if(i>1&&i<c.w-1)set(x0+i,y0-1,col);if(i>3&&i<c.w-3)set(x0+i,y0-2,col)}};
  function drawKite(k,anchorY,ink){const kx=Math.round(k.x+Math.sin(t*.1*k.sp+k.ph)*1.5),ky=Math.round(k.y+Math.cos(t*.07+k.ph));
    const n=Math.max(Math.abs(kx-k.ax),Math.abs(anchorY-ky));for(let s=3;s<n;s+=2){const f=s/n;set(kx+(k.ax-kx)*f,ky+(anchorY-ky)*f+Math.sin(f*Math.PI)*2,ink)}
    for(let y=-2;y<=2;y++)for(let x=-(2-Math.abs(y));x<=2-Math.abs(y);x++)set(kx+x,ky+y,k.c);set(kx,ky-1,'#FFFFFF');
    for(let s=1;s<=3;s++)set(kx+Math.round(Math.sin(t*.25+s)*.8),ky+2+s,k.c);
    if(k.rise){k.y-=.35*k.sp;if(k.y<rows*.12)k.rise=false}}
  const S={
    meadow(){
      sky('#D7ECFA','#FDF8EE',rows*.55);
      disc(Math.round(cols*.8),Math.round(rows*.26),Math.max(3,Math.round(rows*.1)),'#FFE2A6','#FFEFC9');
      clouds.forEach(c=>cloud(c,'#FFFFFF'));
      for(let x=0;x<cols;x++){const y1=Math.round(rows*.5+Math.sin(x/23)*3+Math.sin(x/9)*1.2);for(let y=y1;y<rows;y++)set(x,y,(x+y)%4?'#D3E9CC':'#DFF0D8')}
      for(let x=0;x<cols;x++){const y2=Math.round(rows*.62+Math.sin(x/17+1)*3.4);for(let y=y2;y<rows;y++)set(x,y,(x*3+y)%5?'#AEDAA6':'#BCE2B4')}
      trees.forEach(tr=>{const base=Math.round(rows*.62+Math.sin(tr.x/17+1)*3.4)+1;for(let y=0;y<3;y++)set(tr.x,base-y,'#A07E5E');const cy=base-3-tr.r;disc(tr.x,cy,tr.r,'#6DB97A');for(let y=-tr.r;y<0;y++)for(let x=-tr.r;x<0;x++)if(x*x+y*y<tr.r*tr.r*.5&&(x+y)%2)set(tr.x+x,cy+y,'#8CCB8F')});
      for(let x=0;x<cols;x++){const y3=Math.round(rows*.76+Math.sin(x/13)*1.4);for(let y=y3;y<rows;y++)set(x,y,(x*7+y*3)%6?'#93D18D':'#7FC57C');if(x%3===0)set(x,y3-1,'#93D18D')}
      seedFlowers.forEach(f=>{const y=Math.round(rows*.79+f.y*rows*.2);const lit=!f.tw||(t+f.x)%14<10;set(f.x,y,lit?f.c:'#93D18D');if(f.c!=='#FFFFFF'&&lit&&f.x%3===0)set(f.x,y-1,'#B5E3A9')});
      flies.forEach((f,i)=>{const fx=cols*(.2+.3*i)+Math.sin(t*.05+f.ph)*cols*.12,fy=rows*(.55+.1*Math.sin(t*.09+f.ph*2));const up=t%4<2;set(fx,fy,'#6A5A7A');set(fx-1,fy-(up?1:0),f.c);set(fx+1,fy-(up?1:0),f.c)});
      drawKite(kites[2],Math.round(rows*.6),'rgba(60,70,90,.25)');
    },
    river(){
      sky('#D8CBEF','#FBD2C2',rows*.62);
      const sx=Math.round(cols*.5),sy=Math.round(rows*.4),sr=Math.max(4,Math.round(rows*.16));const MT=[];for(let x=0;x<cols;x++)MT.push(Math.round(rows*.56-Math.abs(Math.sin(x/29))*rows*.1-Math.abs(Math.sin(x/11+2))*rows*.025));
      for(let y=-sr;y<=sr;y++)for(let x=-sr;x<=sr;x++){if(x*x+y*y>sr*sr)continue;if(y>sr*.15&&(y%3===0))continue;set(sx+x,sy+y,x*x+y*y>(sr-1)*(sr-1)?'#F9BE86':'#F7A15E')}
      for(let x=0;x<cols;x++){if(Math.abs(x-sx)<sr*.9)continue;for(let yy=MT[x];yy<rows;yy++)set(x,yy,(x+yy)%3?'#C7B8E3':'#BBACDB')}
      for(let x=sx-Math.ceil(sr*.9);x<=sx+Math.ceil(sr*.9);x++)for(let yy=Math.max(MT[x]||0,sy+Math.round(sr*.55));yy<rows;yy++)set(x,yy,(x+yy)%3?'#C7B8E3':'#BBACDB');
      const band=Math.round(rows*.6);
      for(let x=0;x<cols;x++){const h=1+((x*7)%5===0?2:(x%3===0?1:0));for(let y=band-h;y<band+1;y++)set(x,y,y<band-h+1&&h>1?'#6F9A92':'#5C8A84')}
      [.18,.24,.71].forEach((p,i)=>{const mx=Math.round(cols*p);const h=Math.round(rows*(i<2?.16:.12));for(let y=0;y<h;y++)set(mx,band-y,'#5C8A84');set(mx-1,band-h+1,'#5C8A84');set(mx+1,band-h+1,'#5C8A84');if(i===2)for(let x=-3;x<=3;x++)for(let y=0;y<4-Math.abs(x)*.6;y++)set(mx+x+6,band-y,'#5C8A84')});
      for(let y=band+1;y<rows;y++){const f=(y-band)/(rows-band);for(let x=0;x<cols;x++){const sh=(x+Math.floor(t*.4)+y*7)%13===0;const refl=Math.abs(x-sx)<sr*(1-f*.5)&&((x+y+t)%3===0);set(x,y,refl?'#F7B27A':sh?'#F3E6F3':lerp('#C4B6E4','#E9D6EC',f))}}
      lanterns.forEach((l,i)=>{l.y-=l.s;l.x+=Math.sin(t*.04+l.ph)*.05;if(l.y<-2)Object.assign(l,newLantern(i+t,false));set(l.x,l.y,'#FFC970');set(l.x+1,l.y,'#FFB45A');set(l.x,l.y+1,'#FFB45A');set(l.x+1,l.y+1,'#F59A62');if((t+i)%5<3)set(l.x,l.y-1,'#FFE3A8')});
      [[.3,.22],[.34,.2],[.66,.18]].forEach((b,i)=>{const bx=cols*b[0]+Math.sin(t*.03+i)*3,by=rows*b[1];const up=(t+i)%4<2;set(bx,by,'#7A6696');set(bx-1,by-(up?1:0),'#7A6696');set(bx+1,by-(up?1:0),'#7A6696')});
    },
    kites(){
      sky('#BFE0FA','#EEF7FE',rows*.6);
      clouds.forEach(c=>cloud(c,'#FFFFFF'));
      const street=Math.round(rows*.9);
      houses.forEach(h=>{const top=street-h.h;
        if(h.tree)disc(h.x-1,top-1,3,'#86C48A');
        for(let y=top;y<street;y++)for(let x=h.x;x<h.x+h.w;x++)set(x,y,h.c);
        for(let x=h.x-1;x<=h.x+h.w;x++)set(x,top,'#D9C3A5');
        for(let y=top+2;y<street-1;y+=3)for(let x=h.x+1;x<h.x+h.w-1;x+=2)set(x,y,'#B89A7A');
        if(h.tank)for(let y=1;y<=2;y++)for(let x=1;x<=2;x++)set(h.x+x,top-y,'#C9C2D6');
        if(h.temple){const cx=h.x+Math.floor(h.w/2);for(let s=0;s<6;s++)for(let x=-3+Math.floor(s/2);x<=3-Math.floor(s/2);x++)set(cx+x,top-1-s,'#F2D3A8');for(let s=7;s<10;s++)set(cx,top-s,'#B89A7A');set(cx+1,top-9,'#F2785C')}});
      for(let y=street;y<rows;y++)for(let x=0;x<cols;x++)set(x,y,(x+y)%5?'#EAE2D5':'#E1D7C6');
      const nk=Math.min(kites.length,Math.max(5,Math.round(cols/22)));
      kites.forEach((k,i)=>{if(i<nk||k.user)drawKite(k,street-8,'rgba(60,70,90,.22)')});
    }
  };
  function frame(){
    S[names[cur]]();
    if(mix<1&&prev>=0){const a=buf;buf=old;S[names[prev]]();const b=buf;buf=a;old=b;}
    const fade=Math.round(rows*.32);
    ctx.clearRect(0,0,W,H);
    for(let y=0;y<rows;y++){ctx.globalAlpha=y<fade?Math.pow((y+1)/fade,1.6):1;
      for(let x=0;x<cols;x++){const i=x+y*cols;let c=buf[i];if(mix<1&&prev>=0&&rnd(i*.731)>mix)c=old[i];if(!c)continue;ctx.fillStyle=c;ctx.fillRect(x*C,y*C,C-G,C-G)}}
    ctx.globalAlpha=1;
    if(mix<1)mix=Math.min(1,(performance.now()-mixStart)/1100);
  }
  function go(n){if(n===cur)return;prev=cur;cur=(n+names.length)%names.length;mix=0;mixStart=performance.now();opt.onScene&&opt.onScene(names[cur]);frame()}
  let auto=performance.now();
  function loop(ts){if(!run)return;if(ts-last>95){t++;frame();last=ts;if(opt.auto!==false&&ts-auto>16000){auto=ts;go(cur+1)}}requestAnimationFrame(loop)}
  cv.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){auto=performance.now();go(cur+1)}});
  cv.addEventListener('pointerdown',e=>{
    const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/C,y=(e.clientY-r.top)/C;auto=performance.now();
    if(e.pointerType!=='mouse'&&Math.random()<.35){go(cur+1);return}
    if(names[cur]==='river'){const l=newLantern(lanterns.length,false);l.x=x;l.y=y;lanterns.push(l);if(lanterns.length>26)lanterns.shift()}
    else{const k=newKite(x,kites.length);k.user=true;k.y=Math.max(rows*.3,y);k.rise=true;kites.push(k);if(kites.length>20)kites.splice(9,1)}});
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  build();frame();opt.onScene&&opt.onScene(names[cur]);
  new ResizeObserver(()=>{build();frame()}).observe(cv);
  if(!still)new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)requestAnimationFrame(loop)}).observe(cv);
  return{go,get scene(){return names[cur]}};
};
