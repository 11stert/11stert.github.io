'use strict';
const $=id=>document.getElementById(id), canvas=$('sky'),c=canvas.getContext('2d'),g=$('year').getContext('2d'),p=$('pair').getContext('2d'),sprites=makeFinaleGameSprites();
$('left').src=sprites['burger-idle'];$('right').src=sprites.icecream;
const art=new Image();art.src='journey.png';
const poses=[[[0,564,68,85],[148,564,68,84],[296,564,69,86],[444,564,68,85],[592,564,68,86]],[[296,282,81,79],[444,282,81,78],[592,282,77,81]],[[296,376,84,82],[444,376,82,82],[592,376,85,82]],[[148,470,90,73],[296,470,91,70],[444,470,89,69],[592,470,90,70]]];
let mode=0,frame=-1;
function drawPose(t){
 if(!art.naturalWidth)return;
 const seq=poses[mode],i=Math.floor(t/(mode?530:230))%(seq.length*2-2);
 if(frame===i)return;frame=i;
 const [x,y,w,h]=seq[Math.min(i,seq.length*2-2-i)];p.clearRect(0,0,96,92);p.drawImage(art,x,y,w,h,Math.round((96-w)/2),92-h,w,h)
}
const glyphs={2:['0111110','1100011','0000011','0000110','0011100','0110000','1100000','1100000','1111111'],0:['0111110','1100011','1100011','1100011','1100011','1100011','1100011','1100011','0111110'],7:['1111111','1100011','0000011','0000110','0001100','0001100','0011000','0011000','0011000']};
glyphs[6]=['0011110','0110000','1100000','1100000','1111110','1100011','1100011','1100011','0111110'];
const card=$('card'),year=$('year'),letter=$('letter'),greeting=card.querySelector('h1');
const wishes=['小汉堡，新年快乐！','新的一年，也要贴贴。','小汉堡，我爱你！','岁岁年年，都和你。'];
letter.title='一起跨年';
letter.setAttribute('aria-label',letter.title);

// Keep both sets of pixel lettering at native resolution for a crisp rolling digit.
function makeYear(text,colors){
 const strip=document.createElement('canvas');
 strip.width=year.width;strip.height=year.height;
 const ink=strip.getContext('2d');
 for(const [dy,pad,color,shine] of [[3,1,colors[0]],[2,0,colors[1]],[0,0,colors[2]],[0,0,colors[3],true]]){
  ink.fillStyle=color;
  [...text].forEach((a,k)=>glyphs[a].forEach((line,j)=>[...line].forEach((v,i)=>{
   if(v==='1')ink.fillRect(5+36*k+i*4-pad,j*4+dy+1-pad,4+2*pad,shine?(j<4?4:1):4+pad*2);
  })));
 }
 return strip;
}
const oldYear=makeYear('2026',['#4c3579','#9186d5','#d6dbff','#fff8ff']);
const newYear=makeYear('2027',['#752f55','#e47358','#ffe19a','#fff7d9']);
g.drawImage(oldYear,0,0);
const clamp=n=>Math.max(0,Math.min(1,n));
let turnAt=0,fromX=.5,fromY=.93;
function beginYear(event){
 if(card.dataset.phase!=='ready')return;
 turnAt=performance.now();
 fromX=event.detail?event.clientX/innerWidth:.5;
 fromY=event.detail?event.clientY/innerHeight:.93;
 card.dataset.phase='turning';
 chime(79);
}
function turnYear(t){
 const elapsed=Math.max(0,t-turnAt);
 const duration=reduce?120:940;
 if(elapsed>=duration){
  g.clearRect(0,0,146,40);g.drawImage(newYear,0,0);
  year.setAttribute('aria-label','2027');
  greeting.textContent=wishes[0];
  letter.title='换一张合影';letter.setAttribute('aria-label',letter.title);
  card.setAttribute('aria-label','点夜空放烟花');
  card.dataset.phase='celebrating';
  chime(88);
  return;
 }
 if(reduce)return;
 // Roll only the last digit, while a warm highlight travels across the first three.
 const slide=clamp((elapsed-320)/600);
 const offset=Math.round(42*(.5-.5*Math.cos(Math.PI*slide)));
 const edge=Math.round(109*clamp((elapsed-190)/570));
 g.clearRect(0,0,146,40);
 if(edge>0)g.drawImage(newYear,0,0,edge,40,0,0,edge,40);
 if(edge<109)g.drawImage(oldYear,edge,0,109-edge,40,edge,0,109-edge,40);
 g.drawImage(oldYear,109,0,37,40,109,-offset,37,40);
 g.drawImage(newYear,109,0,37,40,109,42-offset,37,40);
 if(edge>0&&edge<109){
  g.globalCompositeOperation='source-atop';g.fillStyle='#fff9d6ca';g.fillRect(edge-3,0,7,40);g.globalCompositeOperation='source-over';
 }
}
let W,H,stars=[],bursts=[],start=performance.now(),next=0,tick=0;
const rand=Math.random,tau=2*Math.PI,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(){const scale=Math.max(1,Math.min(innerWidth,innerHeight)/385);W=canvas.width=Math.ceil(innerWidth/scale);H=canvas.height=Math.ceil(innerHeight/scale);stars=Array.from({length:145},()=>[rand()*W,rand()*H*.55,rand()*10]);bursts=[];next=0}
fit();addEventListener('resize',fit);
const palettes=[['#fff9cf','#ffcb66','#ff857a'],['#fff3ea','#ff94ce','#ff5688'],['#f5fff6','#91ecff','#9e9aff'],['#fffde0','#f8aeff','#cb89ff']];
function boom(x,y,heart=false,age=0,col=Math.floor(rand()*4)){
 const size=Math.min(H*.195,W*.19)*(.76+rand()*.45),colors=palettes[col],pts=[];
 for(let i=0;i<80;i++){
 let a=tau*i/80,b=i%3===0?.62:.9+rand()*.13;
 let dx=Math.cos(a)*b,dy=Math.sin(a)*b;
 if(heart){dx=Math.sin(a)**3;dy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16}
 pts.push([size*dx,size*dy,colors[i%3],rand()])
 }
 bursts.push({x,y,pts,at:performance.now()-age,colors});if(bursts.length>10)bursts.shift()
}
function glint(x,y,r,color){c.fillStyle=color;x=Math.round(x);y=Math.round(y);c.fillRect(x-r,y,r*2+1,1);c.fillRect(x,y-r,1,r*2+1)}
function launch(t){
 const dt=t-turnAt;
 if(reduce||dt<0||dt>1480)return;
 const rect=year.getBoundingClientRect();
 const x=(rect.left+rect.width*.87)*W/innerWidth,y=(rect.top+rect.height*.5)*H/innerHeight;
 const flight=clamp(dt/560);
 // A small comet carries the tap to the last digit.
 if(dt<785){
  for(let i=0;i<20;i++){
   const k=flight-i*.014;
   if(k<0)break;
   c.globalAlpha=(1-i/20)*clamp((785-dt)/225);
   const xx=fromX*W*(1-k)+x*k+Math.sin(k*Math.PI)*W*.065;
   const yy=fromY*H*(1-k)+y*k-H*.07*Math.sin(k*Math.PI);
   glint(xx,yy,i===0?4:i<5?1:0,i<5?'#fffbdc':'#ffb49a');
  }
 }
 const burst=clamp((dt-555)/925);
 if(burst>0){
  for(let i=0;i<38;i++){
   const a=tau*i/38,r=Math.min(W,H)*(.095+.065*(i%4)/3)*(1-(1-burst)**3);
   c.globalAlpha=Math.min(1,burst*9)*(1-burst*burst);
   glint(x+r*Math.cos(a),y+r*Math.sin(a)+burst*burst*H*.035,i%5===0?2:0,i%2?'#ffcd76':'#fff3bd');
  }
 }
 c.globalAlpha=1;
}
function render(t){
 requestAnimationFrame(render);if(t-tick<(reduce?95:card.dataset.phase==='turning'?14:30))return;tick=t;
 c.clearRect(0,0,W,H);drawPose(reduce?0:t-start);
 for(const [x,y,k] of stars){c.globalAlpha=.55+.43*Math.sin(t*.002+k);glint(x,y,k>9.2?2:0,'#fff2c3')}c.globalAlpha=1;
 if(card.dataset.phase==='turning')turnYear(t);
 if(card.dataset.phase!=='ready')launch(t);
 if(card.dataset.phase==='celebrating'){
  if(!next){boom(W*.18,H*(W<H?.37:.25),false,100,0);boom(W*.82,H*(W<H?.35:.23),true,110,1);next=t+640}
  if(t>next&&!reduce){const side=rand()<.5;boom(W*(side?.09+rand()*.19:.72+rand()*.19),H*(W<H?.29+rand()*.16:.1+rand()*.29),rand()<.16);next=t+485+rand()*325}
 }
 bursts=bursts.filter(o=>t-o.at<2100);
 for(const o of bursts){
 const a=Math.max(0,(t-o.at)/2000),r=1-(1-Math.min(a*1.6,1))**3;
 const glow=c.createRadialGradient(o.x,o.y,0,o.x,o.y,Math.min(W,H)*.22);glow.addColorStop(0,o.colors[1]+'77');glow.addColorStop(1,o.colors[2]+'00');c.globalAlpha=Math.max(0,1-a*1.22);c.fillStyle=glow;c.fillRect(0,0,W,H);
 for(const [dx,dy,color,k] of o.pts){
 const x=o.x+dx*r,y=o.y+dy*r+a*a*H*.05;
 c.globalAlpha=Math.max(0,Math.min(1,1.82-a*(1.75+.32*k)))*(.8+.2*Math.cos(k*50+t*.015));
 if(k>.83)glint(x,y,1,color);else{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),2,2)}
 for(let j=1;j<=7;j++){c.globalAlpha*=.81;c.fillRect(Math.round(x-dx*j*.047*(1-a)),Math.round(y-dy*j*.047*(1-a)-j*a*1.9),1,1)}
 }
 c.globalAlpha=1}
 for(let i=0;i<31;i++){
 let u=(t*.000063+i*.177)%1,x=W*((i*.61803)%1)+8*Math.sin(i+u*5),y=H*(.98-.48*u);
 c.globalAlpha=Math.sin(u*Math.PI)*(.62+.3*Math.cos(t*.003+i));
 glint(x,y,i%4===0?1:0,i%3?'#ffdb85':'#ffbfc3')
 }
 c.globalAlpha=1;
 for(let i=0;i<64;i++){let x=(i*89.3+Math.sin(t*.001+i)*6)%W,y=H*(.66+(i*19%23)*.007);c.globalAlpha=.28+.24*Math.sin(t*.003+i);c.fillStyle=i%2?'#ffcd81':'#ffe6ee';c.fillRect(x,y,1+i%6,1)}c.globalAlpha=1;
}
requestAnimationFrame(render);
let ac,interval,beat=0;
function chime(n,d=.12){if(!interval||!ac)return;const s=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;s.frequency.value=440*2**((n-69)/12);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(d,t+.025);v.gain.exponentialRampToValueAtTime(.0001,t+1.9);s.connect(v).connect(ac.destination);s.start(t);s.stop(t+2)}
function music(){const notes=[76,79,83,86,83,79,74,76,72,76,79,83,81,79,76,74,69,72,76,79,83,81,79,76,74,78,81,86,83,79,78,74];if(beat%4===0)chime([55,59,48,55,45,52,50,57][beat/4],.075);chime(notes[beat],.065);beat=(beat+1)%32}
$('sound').onclick=e=>{e.stopPropagation();if(interval){clearInterval(interval);interval=null;ac.suspend()}else{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();interval=setInterval(music,360);music()}$('sound').setAttribute('aria-pressed',String(!!interval))};
// Observe the first activation before either of the two buttons stops propagation.
card.addEventListener('click',beginYear,{capture:true,once:true});
card.onclick=e=>{
 if(card.dataset.phase!=='celebrating')return;
 boom(e.clientX/innerWidth*W,e.clientY/innerHeight*H,true,0,1);chime(88);
};
letter.onclick=e=>{
 e.stopPropagation();
 if(card.dataset.phase!=='celebrating')return;
 mode=(mode+1)%poses.length;frame=-1;start=performance.now();
 boom(W*.5,H*.415,true,0,1);chime(86);greeting.textContent=wishes[mode];
};

