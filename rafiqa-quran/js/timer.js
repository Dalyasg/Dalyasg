/* Dalia Alotibi */
{
const $=id=>document.getElementById(id);const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
try{
const PRE={rev:{u:'الجزء',ph:[['تهيئة: أول آية من كل وجه',2],['تسميع غيبي حدرًا',18],['تصحيح وتكرار ٣ مرات',7],['ربط بالجزء التالي',3]]},
 hifz:{u:'المقطع',ph:[['استماع للمقطع من قارئ متقن',3],['قراءة نظرًا ١٠ مرات',8],['تسميع غيبًا آية آية',9],['تسميع المقطع كاملًا ٣ مرات',5],['ربطه بما حفظتِ أمس',5]]},
 bq:{u:'جزء البقرة',ph:[['استعاذة وتهيئة',1],['قراءة بتدبّر',17],['دعاء',2]]}};
let M='rev',R=4,PH=PRE.rev.ph,T,iv=null,ac=null;
const reset=()=>{clearInterval(iv);PH=PRE[M].ph;T={p:0,j:1,left:PH[0][1]*60,run:false,last:0};drawT()};
const fmt=s=>ar(String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'));
function beep(){try{navigator.vibrate&&navigator.vibrate(300)}catch(e){}try{if(!ac)return;[660,880].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.18;o.frequency.value=f;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.7)})}catch(e){}}
function drawT(){const cyc=PH.reduce((x,p)=>x+p[1],0),tot=((R-T.j)*cyc+PH.slice(T.p+1).reduce((x,p)=>x+p[1],0))*60+T.left;
 $('tot').textContent='المتبقي من الجلسة: '+ar(Math.floor(tot/3600)+':'+String(Math.floor(tot%3600/60)).padStart(2,'0')+':'+String(tot%60).padStart(2,'0'));
 $('phs').innerHTML=PH.map((p,i)=>`<li class="${i===T.p?'on':''}"><span>${p[0]}</span><span>${ar(p[1])} د</span></li>`).join('');
 $('phName').textContent=T.run||T.left<PH[T.p][1]*60?PH[T.p][0]:'جاهزة؟';$('clk').textContent=fmt(T.left);$('jn').textContent=`${PRE[M].u} ${ar(T.j)} من ${ar(R)}`;
 $('arc').style.strokeDashoffset=276.5*(1-T.left/(PH[T.p][1]*60));$('go').textContent=T.run?'إيقاف مؤقت':'ابدئي'}
function next(){beep();T.p++;if(T.p>=PH.length){T.p=0;T.j++;if(T.j>R){T.j=1;T.run=false;clearInterval(iv);T.left=PH[0][1]*60;drawT();$('phName').textContent='انتهت الجلسة! أحسنتِ';return}}T.left=PH[T.p][1]*60;drawT()}
function tick(){const n=Date.now(),d=Math.floor((n-T.last)/1000);if(d>=1){T.left-=d;T.last+=d*1000;if(T.left<=0)next();else drawT()}}
$('go').onclick=()=>{try{const A=window.AudioContext||window.webkitAudioContext;if(A&&!ac)ac=new A();if(ac&&ac.resume)ac.resume()}catch(e){}if(T.run){T.run=false;clearInterval(iv)}else{T.run=true;T.last=Date.now();iv=setInterval(tick,250)}drawT()};
$('skip').onclick=()=>{T.last=Date.now();next()};$('rst').onclick=reset;
$('tmode').onchange=e=>{M=e.target.value;if(M==='bq'){R=3;$('tRounds').value=3}reset()};
$('tRounds').onchange=e=>{R=+e.target.value;reset()};
reset();
}catch(e){var m=document.getElementById('phName');if(m)m.textContent='تعذّر تشغيل المؤقت';}
}
