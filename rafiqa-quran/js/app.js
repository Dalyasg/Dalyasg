/* Dalia Alotibi */
{
const $=id=>document.getElementById(id);
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace('.','٫');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const pw=n=>n===1?'وجه':n===2?'وجهان':(n>2&&n<=10?'أوجه':'وجهًا');
const jw=n=>n>10||n%1?'جزءًا':(n>2?'أجزاء':'جزء');

/* ---- data ---- */
const NAMES="الفاتحة البقرة آل_عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس".split(' ').map(s=>s.replace('_',' '));
const SP=[1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,600,600,601,601,601,602,602,602,603,603,603,604,604,604];
const JST=j=>j===1?1:20*(j-1)+2,JEN=j=>j===30?604:JST(j+1)-1;
const juzOf=p=>p<22?1:Math.min(30,Math.floor((p-2)/20)+1);
const surOf=p=>{let i=0;while(i<113&&SP[i+1]<=p)i++;return i};
const surEnd=i=>i===113?604:Math.max(SP[i],SP[i+1]-1);
const surOn=p=>{const s=[];for(let i=0;i<114;i++)if(SP[i]===p)s.push(i);if(!s.length)return[surOf(p)];if(s[0]>=46&&SP[s[0]-1]<p)s.unshift(s[0]-1);return s};
const groups=ps=>{const a=[...new Set(ps)].sort((x,y)=>x-y),g=[];a.forEach(p=>{const l=g[g.length-1];if(l&&p===l[1]+1)l[1]=p;else g.push([p,p])});return g};
const rangeTxt=ps=>groups(ps).map(([a,b])=>a===b?ar(a):ar(a)+'–'+ar(b)).join('، ');
const surTxt=ps=>{const s=[...new Set(ps.flatMap(surOn))].sort((a,b)=>a-b);if(!s.length)return'';return s.length>3?NAMES[s[0]]+' … '+NAMES[s[s.length-1]]:s.map(i=>NAMES[i]).join('، ')};
const ST_ALL=[[1,'الفاتحة ١','الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'],[2,'البقرة ١٤٢','سَيَقُولُ السُّفَهَاءُ مِنَ النَّاسِ'],[3,'البقرة ٢٥٣','تِلْكَ الرُّسُلُ فَضَّلْنَا بَعْضَهُمْ عَلَىٰ بَعْضٍ'],[4,'آل عمران ٩٣','كُلُّ الطَّعَامِ كَانَ حِلًّا لِّبَنِي إِسْرَائِيلَ'],[5,'النساء ٢٤','وَالْمُحْصَنَاتُ مِنَ النِّسَاءِ'],[6,'النساء ١٤٨','لَّا يُحِبُّ اللَّهُ الْجَهْرَ بِالسُّوءِ مِنَ الْقَوْلِ'],[7,'المائدة ٨٢','لَتَجِدَنَّ أَشَدَّ النَّاسِ عَدَاوَةً لِّلَّذِينَ آمَنُوا'],[8,'الأنعام ١١١','وَلَوْ أَنَّنَا نَزَّلْنَا إِلَيْهِمُ الْمَلَائِكَةَ'],[9,'الأعراف ٨٨','قَالَ الْمَلَأُ الَّذِينَ اسْتَكْبَرُوا مِن قَوْمِهِ'],[10,'الأنفال ٤١','وَاعْلَمُوا أَنَّمَا غَنِمْتُم مِّن شَيْءٍ'],[11,'التوبة ٩٣','إِنَّمَا السَّبِيلُ عَلَى الَّذِينَ يَسْتَأْذِنُونَكَ وَهُمْ أَغْنِيَاءُ'],[12,'هود ٦','وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا'],[13,'يوسف ٥٣','وَمَا أُبَرِّئُ نَفْسِي ۚ إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ'],[14,'الحجر ١','الر ۚ تِلْكَ آيَاتُ الْكِتَابِ وَقُرْآنٍ مُّبِينٍ'],[15,'الإسراء ١','سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا'],[16,'الكهف ٧٥','قَالَ أَلَمْ أَقُل لَّكَ إِنَّكَ لَن تَسْتَطِيعَ مَعِيَ صَبْرًا'],[17,'الأنبياء ١','اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُّعْرِضُونَ'],[18,'المؤمنون ١','قَدْ أَفْلَحَ الْمُؤْمِنُونَ'],[19,'الفرقان ٢١','وَقَالَ الَّذِينَ لَا يَرْجُونَ لِقَاءَنَا'],[20,'النمل ٥٦','فَمَا كَانَ جَوَابَ قَوْمِهِ إِلَّا أَن قَالُوا أَخْرِجُوا آلَ لُوطٍ'],[21,'العنكبوت ٤٦','وَلَا تُجَادِلُوا أَهْلَ الْكِتَابِ إِلَّا بِالَّتِي هِيَ أَحْسَنُ'],[22,'الأحزاب ٣١','وَمَن يَقْنُتْ مِنكُنَّ لِلَّهِ وَرَسُولِهِ'],[23,'يس ٢٨','وَمَا أَنزَلْنَا عَلَىٰ قَوْمِهِ مِن بَعْدِهِ مِن جُندٍ مِّنَ السَّمَاءِ'],[24,'الزمر ٣٢','فَمَنْ أَظْلَمُ مِمَّن كَذَبَ عَلَى اللَّهِ'],[25,'فصلت ٤٧','إِلَيْهِ يُرَدُّ عِلْمُ السَّاعَةِ'],[26,'الأحقاف ١','حم'],[27,'الذاريات ٣١','قَالَ فَمَا خَطْبُكُمْ أَيُّهَا الْمُرْسَلُونَ'],[28,'المجادلة ١','قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا'],[29,'الملك ١','تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ'],[30,'النبأ ١','عَمَّ يَتَسَاءَلُونَ']];
const FAM_ALL=[['السور الطوال في أول المصحف','الفاتحة ثم البقرة وآل عمران (الزهراوان) ثم النساء والمائدة، ثم الأنعام والأعراف والأنفال',['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال']],['البداية الطويلة','التوبة بلا بسملة، ثم ثلاثة أنبياء متتالون',['التوبة','يونس','هود','يوسف']],['عائلة «الر»','كلها «الر» إلا الرعد «المر»',['الرعد','إبراهيم','الحجر']],['الرحلة','نحلة سرت ليلًا إلى الكهف، فوجدت مريم وطه والأنبياء',['النحل','الإسراء','الكهف','مريم','طه','الأنبياء']],['الحج والمؤمنون','حجّ المؤمنون فرأوا النور والفرقان',['الحج','المؤمنون','النور','الفرقان']],['الطواسين','طسم، طس، طسم',['الشعراء','النمل','القصص']],['عائلة «الم»','أربع سور متتالية تبدأ بـ «الم»',['العنكبوت','الروم','لقمان','السجدة']],['من الأحزاب إلى الزمر','سبع سور قبل الحواميم',['الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر']],['الحواميم السبعة','كلها تبدأ بـ «حم»',['غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف']],['المفصّل','محمد ثم الفتح، والحجرات قبل «ق»',['محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد']],['جزء قد سمع','تسع سور مدنية',['المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم']],['جزء تبارك','إحدى عشرة سورة',['الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات']],['جزء عم (أوله)','النبأ ثم النازعات ثم عبس',['النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق']],['جزء عم (وسطه)','من البروج إلى الشرح',['البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح']],['جزء عم (قبل آخره)','من التين إلى الكوثر',['التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر']],['جزء عم (آخره)','من الكافرون إلى الناس',['الكافرون','النصر','المسد','الإخلاص','الفلق','الناس']]];
const RANGE={1:'الفاتحة ← البقرة ١٤١',2:'البقرة ١٤٢ ← ٢٥٢',3:'البقرة ٢٥٣ ← آل عمران ٩٢',4:'آل عمران ٩٣ ← النساء ٢٣',5:'النساء ٢٤ ← ١٤٧',6:'النساء ١٤٨ ← المائدة ٨١',7:'المائدة ٨٢ ← الأنعام ١١٠',8:'الأنعام ١١١ ← الأعراف ٨٧',9:'الأعراف ٨٨ ← الأنفال ٤٠',10:'الأنفال ٤١ ← التوبة ٩٢',11:'التوبة ٩٣ ← هود ٥',12:'هود ٦ ← يوسف ٥٢',13:'يوسف ٥٣ ← إبراهيم',14:'الحجر ← النحل',15:'الإسراء ← الكهف ٧٤',16:'الكهف ٧٥ ← طه',17:'الأنبياء ← الحج',18:'المؤمنون ← الفرقان ٢٠',19:'الفرقان ٢١ ← النمل ٥٥',20:'النمل ٥٦ ← العنكبوت ٤٥',21:'العنكبوت ٤٦ ← الأحزاب ٣٠',22:'الأحزاب ٣١ ← يس ٢٧',23:'يس ٢٨ ← الزمر ٣١',24:'الزمر ٣٢ ← فصلت ٤٦',25:'فصلت ٤٧ ← الجاثية',26:'الأحقاف ← الذاريات ٣٠',27:'الذاريات ٣١ ← الحديد',28:'المجادلة ← التحريم',29:'الملك ← المرسلات',30:'النبأ ← الناس'};
const JS=[0,1,2,2,3,4,4,5,6,7,8,9,11,12,15,17,18,21,23,25,27,29,33,36,39,41,46,51,58,67,78];
const BQ=[{p:[2,17],a:'الآيات ١ – ١١٢',f:'الم ۝ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ'},{p:[18,33],a:'الآيات ١١٣ – ٢١٥',f:'وَقَالَتِ الْيَهُودُ لَيْسَتِ النَّصَارَىٰ عَلَىٰ شَيْءٍ'},{p:[34,49],a:'الآيات ٢١٦ – ٢٨٦',f:'كُتِبَ عَلَيْكُمُ الْقِتَالُ وَهُوَ كُرْهٌ لَّكُمْ'}];
const TIMES=['بعد الفجر','الضحى','بعد الظهر','بعد العصر','بعد المغرب','بعد العشاء','قبل النوم'];
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

/* ---- dates ---- */
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=v=>{const[y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const T=()=>iso(today());
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const ago=v=>v?Math.round((today()-parse(v))/864e5):Infinity;
let hijF,wdF;try{hijF=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'})}catch(e){}
try{wdF=new Intl.DateTimeFormat('ar-SA',{weekday:'long'})}catch(e){}
const hij=d=>{try{return hijF?hijF.format(d):iso(d)}catch(e){return iso(d)}};
const wd=d=>{try{return wdF.format(d)}catch(e){return WD[d.getDay()]}};

/* ---- state ---- */
const K='quran-rafiqa-v1';let S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
const D0=()=>({name:'',hz:{on:1,dir:-1,amt:7.5,from:604,off:[5]},rv:{near:10,far:20,cur:0},pg:{},days:{},plan:null,bq:{t:['بعد العصر','بعد المغرب','بعد العشاء'],d:{}},ex:{on:0,a:10,b:30,h:1,s:'',e:'',done:{},err:{}},log:[],known:{},sc:{r:0,w:0},qs:'mine'});
function norm(){const d=D0();for(const k in d)if(S[k]==null)S[k]=d[k];S.hz={...d.hz,...S.hz};S.rv={...d.rv,...S.rv};S.bq={...d.bq,...S.bq};S.ex={...d.ex,...S.ex};S.ex.done=S.ex.done||{};S.ex.err=S.ex.err||{};
 if(!S.ex.s){S.ex.s=T();S.ex.e=iso(addD(today(),7))}}
norm();
try{const o=JSON.parse(localStorage.getItem('q20-app-v1')||'null');if(o&&!S.mig){S.mig=1;if(o.log&&o.log.length&&!S.log.length)S.log=o.log;if(o.cfg)S.ex={...S.ex,a:o.cfg.a,b:o.cfg.b,h:o.cfg.h};S.ex.done=o.done||{};S.ex.err=o.err||{};S.known=o.known||{}}}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const H=p=>(S.pg[p]&&S.pg[p].h)||0;
const memPages=()=>{const o=[];for(let p=1;p<=604;p++)if(H(p)>=1)o.push(p);return o};
const memSum=()=>{let s=0;for(const k in S.pg)s+=Math.min(1,S.pg[k].h||0);return s};
const day=()=>S.days[T()]=S.days[T()]||{h:0,r:0};

/* ---- effects ---- */
let snap=null,tt=null;
function toast(msg,undo){$('tmsg').textContent=msg;$('tundo').hidden=!undo;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),4200)}
$('tundo').onclick=()=>{if(!snap)return;S=JSON.parse(snap);snap=null;norm();save();renderAll();$('toast').classList.remove('on')};
function act(msg,fn,el){snap=JSON.stringify(S);fn();save();renderAll();toast(msg,true);if(el)burst(el)}
function burst(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=el.getBoundingClientRect(),b=document.createElement('div');b.className='burst';b.style.left=r.left+r.width/2+'px';b.style.top=r.top+r.height/2+'px';
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2,d=60+Math.random()*60,s=document.createElement('i');s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',Math.sin(a)*d+'px');s.style.animationDelay=Math.random()*80+'ms';b.appendChild(s)}
 document.body.appendChild(b);setTimeout(()=>b.remove(),1300)}

/* ---- plan ---- */
const hifzDay=(d=today())=>S.hz.on&&!S.hz.off.includes(d.getDay());
function seq(){const o=[],f=S.hz.from,dir=S.hz.dir;for(let k=0;k<604;k++){const p=((f-1+dir*k)%604+604)%604+1;o.push(p)}return o}
function nextNew(){const out=[];let need=S.hz.amt/15;for(const p of seq()){if(need<=.001)break;const h=H(p);if(h>=1)continue;const a=Math.min(need,1-h);out.push([p,+a.toFixed(4)]);need-=a;if(S.hz.amt<15)break}return out}
function makePlan(){const m=memPages();
 const rec=m.filter(p=>S.pg[p].m).sort((a,b)=>S.pg[b].m.localeCompare(S.pg[a].m)||(S.hz.dir<0?a-b:b-a));
 const near=rec.slice(0,S.rv.near).sort((a,b)=>a-b);
 const rest=m.filter(p=>!near.includes(p));let far=[];
 if(rest.length){if(S.rv.far>=rest.length)far=rest.slice();else{let i=rest.findIndex(p=>p>S.rv.cur);if(i<0)i=0;for(let k=0;k<S.rv.far;k++)far.push(rest[(i+k)%rest.length])}}
 const used=new Set([...near,...far]);
 const weak=m.filter(p=>!used.has(p)&&(S.pg[p].e||0)>=2).sort((a,b)=>S.pg[b].e-S.pg[a].e).slice(0,3);
 S.plan={d:T(),nw:hifzDay()?nextNew():[],near,far,weak,dn:{}};save()}
const ensurePlan=()=>{if(!S.plan||S.plan.d!==T())makePlan()};
function mark(k){const P=S.plan,d=day();
 if(k==='nw'){P.nw.forEach(([p,a])=>{const g=S.pg[p]=S.pg[p]||{};g.h=Math.min(1,(g.h||0)+a);if(g.h>=.995){g.h=1;g.m=T();g.r=T()}});d.h+=P.nw.reduce((x,y)=>x+y[1],0)}
 else{const ps=P[k];ps.forEach(p=>{const g=S.pg[p]=S.pg[p]||{h:1};g.r=T();g.n=(g.n||0)+1});d.r+=ps.length;if(k==='far'&&ps.length)S.rv.cur=ps[ps.length-1]}
 P.dn[k]=1}
function streak(){let n=0,d=today();const has=x=>{const v=S.days[iso(x)];return v&&(v.h>0||v.r>0||v.b)};if(!has(d))d=addD(d,-1);while(has(d)){n++;d=addD(d,-1)}return n}
function finishDate(){let rem=604-memSum(),d=today(),n=0;if(rem<=0)return null;const a=S.hz.amt/15;if(!S.hz.on||S.hz.off.length>=7)return undefined;
 if(S.plan&&S.plan.dn.nw)d=addD(d,1);while(rem>0.001&&n<6000){if(hifzDay(d))rem-=a;if(rem>0.001)d=addD(d,1);n++}return d}

/* ---- hero ---- */
function renderHero(){const ms=memSum(),pc=ms/604*100;const h=new Date().getHours();
 $('hello').textContent=(h<12?'صباح الخير':'مساء النور')+(S.name?'، '+S.name:'');
 $('hdate').textContent=wd(today())+' '+hij(today());
 $('hpc').textContent=ar(pc<10&&pc>0?pc.toFixed(1):Math.round(pc))+'٪';
 $('hpcs').textContent=`${ar(Math.round(ms))} ${pw(Math.round(ms))} · نحو ${ar(+(ms/20).toFixed(1))} ${jw(+(ms/20).toFixed(1))}`;
 requestAnimationFrame(()=>$('hring').style.strokeDashoffset=276.5*(1-Math.min(1,pc/100)));
 let wk=0,wr=0;for(let i=0;i<7;i++){const v=S.days[iso(addD(today(),-i))];if(v){wk+=v.h;wr+=v.r}}
 const fd=finishDate(),sk=streak();
 $('hstats').innerHTML=[[ar(sk),sk===1?'يوم متواصل':'أيام متواصلة'],[ar(Math.round(wk*10)/10),'وجه حفظ هذا الأسبوع'],[ar(wr),'وجه مراجعة هذا الأسبوع'],[fd===null?'ختمتِ':fd?hij(fd).replace(/ هـ$/,''):'—',fd===null?'ما شاء الله':'موعد ختم الحفظ المتوقع']].map(([b,s])=>`<div class="st"><b>${b}</b><span>${s}</span></div>`).join('');
 $('htag').textContent=S.ex.on&&examLeft()>=0?`باقي على اختبارك ${examLeft()===0?'اليوم':ar(examLeft())+' '+(examLeft()===1?'يوم':examLeft()<=10?'أيام':'يومًا')}`:'رفيقتك اليومية مع كتاب الله'}

/* ---- home ---- */
const lineTxt=(p,a)=>{const s=Math.round(H(p)*15)+1,e=Math.min(15,Math.round((H(p)+a)*15));return s===1&&e===15?'الوجه كاملًا':`الأسطر ${ar(s)} – ${ar(e)}`};
function blk(k,t,sub,ps,color,i){const P=S.plan,dn=!!P.dn[k];if(!ps.length)return'';const isN=k==='nw',pages=isN?ps.map(x=>x[0]):ps;
 const chips=isN?'':`<div class="chips">${pages.map(p=>{const e=(S.pg[p]&&S.pg[p].e)||0;return`<button type="button" class="chip" data-err="${p}" aria-label="خطأ في صفحة ${p}">${ar(p)}${e?`<i>${ar(e)}</i>`:''}</button>`}).join('')}</div>`;
 const amt=isN?ps.map(([p,a])=>`ص ${ar(p)}: ${lineTxt(p,a)}`).join(' · '):'';
 return`<article class="wb rv ${dn?'dn':''}" style="--k:${color};--i:${i}"><div class="wh"><h3>${t}</h3><span class="wc">${isN?'':ar(pages.length)+' '+pw(pages.length)}</span></div><p class="ws">${sub}</p><div class="wr"><b>ص ${rangeTxt(pages)}</b> · ${surTxt(pages)}</div>${isN?`<div class="qk">${amt}</div>`:''}${chips}<div class="wa"><a href="https://quran.com/page/${pages[0]}" target="_blank" rel="noopener">قراءة واستماع ↗</a><span style="display:flex;gap:8px">${isN&&dn?'<button class="btn o" data-more="1">زيدي مقدارًا آخر</button>':''}<button class="btn${dn?' o':''}" data-done="${k}"${dn?' disabled':''}>${dn?'تمّ بحمد الله':'أنهيتُه ✓'}</button></span></div></article>`}
function renderHome(){ensurePlan();const P=S.plan,m=memPages().length;let h='';
 if(!m&&!memSum())h+=`<div class="card rv" style="--i:1;border:2px solid var(--gold)"><h3 style="font-size:24px">أهلًا بك، لنبدأ في ثلاث خطوات</h3><ol class="how" style="margin-top:10px"><li>حدّدي ما تحفظينه سابقًا من <a href="#map">خريطة المحفوظ</a> (بالسور أو بالأجزاء).</li><li>اضبطي مقدار الحفظ والمراجعة من <a href="#plan">خطة الحفظ</a>.</li><li>ارجعي هنا كل يوم: الورد جاهز ومحسوب لك.</li></ol></div>`;
 if(P.nw.length)h+=blk('nw','الحفظ الجديد',H(P.nw[0][0])>0?'تكملة من حيث وقفتِ. اقرئيه نظرًا ١٠ مرات ثم سمّعيه غيبًا.':'اقرئيه نظرًا ١٠ مرات ثم سمّعيه غيبًا.',P.nw,'var(--gold)',2);
 else if(S.hz.on&&memSum()>=603.9)h+=`<div class="wb rv" style="--i:2"><h3>ختمتِ حفظ القرآن، ما شاء الله تبارك الله</h3><p class="ws">ركّزي الآن على المراجعة البعيدة، وزيدي مقدارها من الخطة.</p></div>`;
 else if(S.hz.on)h+=`<div class="wb rv" style="--i:2;--k:var(--line)"><h3>اليوم إجازة من الحفظ الجديد</h3><p class="ws">يوم ${WD[today().getDay()]} للمراجعة فقط. ثبّتي ما حفظتِ.</p></div>`;
 h+=blk('near','المراجعة القريبة','آخر ما حفظتِ، حتى يثبت قبل أن يبتعد.',P.near,'#1d7a4f',3);
 h+=blk('far','المراجعة البعيدة','دورة تمرّ على كل محفوظك بالترتيب.',P.far,'#0f3d33',4);
 h+=blk('weak','المواضع الضعيفة','أوجه تكرر فيها الخطأ، كرّريها ثلاثًا.',P.weak,'var(--bad)',5);
 if(m&&!P.near.length&&!P.far.length)h+=`<div class="empty">ستظهر المراجعة هنا بعد أول وجه تتمين حفظه.</div>`;
 $('wird').innerHTML=h;
 renderExamBox();renderBqMini();renderTips();renderHeat()}
$('wird').addEventListener('click',e=>{const d=e.target.closest('[data-done]'),c=e.target.closest('[data-err]'),mo=e.target.closest('[data-more]');
 if(d&&!d.disabled){const k=d.dataset.done;act(k==='nw'?'تقبّل الله، سُجّل الحفظ':'تقبّل الله، سُجّلت المراجعة',()=>mark(k),d)}
 if(c){const p=+c.dataset.err;const g=S.pg[p]=S.pg[p]||{h:1};g.e=(g.e||0)+1;save();renderHome();renderMap();toast(`سُجّل خطأ في ص ${ar(p)} (المجموع ${ar(g.e)})`,false)}
 if(mo){act('أُضيف مقدار جديد',()=>{S.plan.nw=nextNew();S.plan.dn.nw=0})}});
function renderTips(){const m=memPages(),t=[];
 const stale=m.filter(p=>ago(S.pg[p].r)>21).length,weak=m.filter(p=>(S.pg[p].e||0)>=3).length;
 const cyc=m.length&&S.rv.far?Math.ceil(Math.max(0,m.length-S.rv.near)/S.rv.far):0;
 if(cyc)t.push(`<b>دورة المراجعة:</b> تمرّين على كل محفوظك كل ${ar(cyc)} ${cyc===1?'يوم':cyc<=10?'أيام':'يومًا'}.${cyc>30?' الأفضل ألا تزيد عن شهر، فزيدي المراجعة البعيدة من الخطة.':''}`);
 if(stale)t.push(`<b>${ar(stale)} ${pw(stale)}</b> لم تُراجَع منذ أكثر من ٣ أسابيع. ستأتيك تباعًا في المراجعة البعيدة.`);
 if(weak)t.push(`<b>${ar(weak)} ${pw(weak)}</b> فيها ٣ أخطاء أو أكثر، تظهر لك في «المواضع الضعيفة». صفّري أخطاءها من الخريطة إذا أتقنتِها.`);
 const fd=finishDate();if(fd&&S.hz.on)t.push(`بهذا المقدار تختمين الحفظ بإذن الله يوم <b>${wd(fd)} ${hij(fd)}</b>.`);
 const sk=streak();if(sk>=3)t.push(`<b>${ar(sk)} أيام متواصلة</b>، أحبّ الأعمال إلى الله أدومها وإن قلّ.`);
 if(!t.length)t.push('ابدئي بورد اليوم، وكل ما تنجزينه يُحسب ويظهر هنا.');
 $('tips').innerHTML=t.map(x=>`<div class="tip">${x}</div>`).join('')}
function renderHeat(){let h='';const t0=today();for(let i=83;i>=0;i--){const d=addD(t0,-i),v=S.days[iso(d)],s=v?v.h*4+v.r/5+(v.b||0)*.5:0;const l=s<=0?0:s<1?1:s<2.5?2:s<5?3:4;h+=`<i class="l${l}${i===0?' td':''}" title="${hij(d)}"></i>`}$('heat').innerHTML=h}

/* ---- baqarah ---- */
const bqDay=d=>S.bq.d[d]=S.bq.d[d]||[0,0,0];
const bqStreak=()=>{let n=0,d=today();const full=x=>{const v=S.bq.d[iso(x)];return v&&v.every(Boolean)};if(!full(d))d=addD(d,-1);while(full(d)){n++;d=addD(d,-1)}return n};
function nowSlot(){const h=new Date().getHours();const map={'بعد الفجر':[4,8],'الضحى':[8,12],'بعد الظهر':[12,15],'بعد العصر':[15,18],'بعد المغرب':[18,19.5],'بعد العشاء':[19.5,23],'قبل النوم':[21,27]};return S.bq.t.findIndex(t=>{const r=map[t];return r&&h>=r[0]&&h<r[1]})}
function renderBq(){const v=S.bq.d[T()]||[0,0,0],ns=nowSlot();
 $('bqs').innerHTML=BQ.map((b,i)=>`<article class="bp rv${v[i]?' d':''}${!v[i]&&ns===i?' now':''}" style="--i:${i+3}"><span class="no">${ar(i+1)}</span><span class="tm">${v[i]?'✓ ':''}${esc(S.bq.t[i])}</span><h3>الجزء ${['الأول','الثاني','الثالث'][i]}</h3><div class="ay">${b.a} · ص ${ar(b.p[0])}–${ar(b.p[1])}</div><p style="font-family:Amiri,serif;font-size:20px;margin:.5em 0 0">﴿${b.f}﴾</p>
 <select data-bt="${i}" aria-label="وقت الجزء ${i+1}">${TIMES.map(t=>`<option${t===S.bq.t[i]?' selected':''}>${t}</option>`).join('')}</select>
 <div class="row"><a class="btn o" style="display:grid;place-items:center;text-decoration:none" href="https://quran.com/page/${b.p[0]}" target="_blank" rel="noopener">افتحي المصحف</a><button class="btn${v[i]?' o':''}" data-bq="${i}">${v[i]?'تراجعي':'قرأته ✓'}</button></div></article>`).join('');
 const done=v.filter(Boolean).length;let tot=0;for(const k in S.bq.d)if(S.bq.d[k].every(Boolean))tot++;
 $('bqst').innerHTML=`<div class="card"><b>${ar(done)}/٣</b><span class="qk">اليوم</span></div><div class="card"><b>${ar(bqStreak())}</b><span class="qk">أيام متتالية</span></div><div class="card"><b>${ar(tot)}</b><span class="qk">مرة ختمتِ البقرة</span></div>`;
 let w='';for(let i=6;i>=0;i--){const d=addD(today(),-i),x=S.bq.d[iso(d)]||[0,0,0],c=x.filter(Boolean).length;w+=`<div><i><u style="height:${c/3*100}%"></u></i>${i===0?'اليوم':WD[d.getDay()]}</div>`}$('bqwk').innerHTML=w}
function renderBqMini(){const v=S.bq.d[T()]||[0,0,0];$('bqmini').innerHTML=`<div class="bqm">${BQ.map((b,i)=>`<span class="${v[i]?'d':''}">${esc(S.bq.t[i])}<br>${v[i]?'✓ تم':'ص '+ar(b.p[0])+'–'+ar(b.p[1])}</span>`).join('')}</div><p class="qk" style="margin:.6em 0 0"><a href="#baqarah">افتحي ورد البقرة</a></p>`}
$('bqs').addEventListener('click',e=>{const b=e.target.closest('[data-bq]');if(!b)return;const i=+b.dataset.bq,v=bqDay(T());const was=v[i];
 act(was?'أُلغي التأشير':v.filter(Boolean).length===2?'ختمتِ سورة البقرة اليوم، بارك الله فيك':'تقبّل الله',()=>{v[i]=was?0:1;const d=day();d.b=v.filter(Boolean).length},was?null:b)});
$('bqs').addEventListener('change',e=>{const s=e.target.closest('[data-bt]');if(!s)return;S.bq.t[+s.dataset.bt]=s.value;save();renderBq();renderBqMini()});

/* ---- plan view ---- */
function renderPlan(){$('pOn').value=S.hz.on?1:0;$('pDir').value=S.hz.dir;$('pAmt').value=S.hz.amt;$('pNear').value=S.rv.near;$('pFar').value=S.rv.far;
 const opts=NAMES.map((n,i)=>{const p=S.hz.dir<0?surEnd(i):SP[i];return`<option value="${p}">${S.hz.dir<0?'آخر':'أول'} سورة ${n} (ص ${ar(p)})</option>`});
 $('pFrom').innerHTML=(S.hz.dir<0?opts.reverse():opts).join('');$('pFrom').value=S.hz.from;
 if($('pFrom').value!=S.hz.from){$('pFrom').insertAdjacentHTML('afterbegin',`<option value="${S.hz.from}">ص ${ar(S.hz.from)}</option>`);$('pFrom').value=S.hz.from}
 $('pDays').innerHTML=WD.map((w,i)=>`<label><input type="checkbox" value="${i}"${S.hz.off.includes(i)?'':' checked'}>${w}</label>`).join('');
 const m=memPages().length,rem=604-memSum(),fd=finishDate(),cyc=m&&S.rv.far?Math.ceil(Math.max(0,m-S.rv.near)/S.rv.far):0,hd=7-S.hz.off.length;
 $('proj').innerHTML=[[ar(Math.round(rem)),'وجهًا باقية للحفظ'],[fd?hij(fd):fd===null?'تم':'—','موعد ختم الحفظ المتوقع'],[ar(+(S.hz.amt/15*hd).toFixed(1)),'وجه حفظ في الأسبوع'],[cyc?ar(cyc)+' يوم':'—','لدورة مراجعة كاملة']].map(([b,s],i)=>`<div class="card rv" style="--i:${i+3}"><b>${b}</b><span class="qk">${s}</span></div>`).join('')}
const replan=()=>{const P=S.plan;if(!P||!Object.keys(P.dn).length)makePlan();save();renderAll()};
$('pOn').onchange=e=>{S.hz.on=+e.target.value;replan()};
$('pDir').onchange=e=>{S.hz.dir=+e.target.value;S.hz.from=S.hz.dir<0?604:1;replan()};
$('pFrom').onchange=e=>{S.hz.from=+e.target.value;replan()};
$('pAmt').onchange=e=>{S.hz.amt=+e.target.value;replan()};
$('pNear').onchange=e=>{S.rv.near=+e.target.value;replan()};
$('pFar').onchange=e=>{S.rv.far=+e.target.value;replan()};
$('pDays').onchange=()=>{S.hz.off=[...$('pDays').querySelectorAll('input')].filter(x=>!x.checked).map(x=>+x.value);replan()};

/* ---- map ---- */
let selP=0;
const cls=p=>{const g=S.pg[p],h=H(p);if(!h)return'c0';let c=h<1?'c1':(a=>a<=7?'cf':a<=21?'co':'cs')(ago(g.r));if((g.e||0)>=3)c+=' cw';return c};
function renderMap(){let h='';for(let j=1;j<=30;j++){let c='',n=0;for(let p=JST(j);p<=JEN(j);p++){if(H(p)>=1)n++;c+=`<button type="button" class="cell ${cls(p)}${p===selP?' csel':''}" data-p="${p}" aria-label="صفحة ${p}" title="ص ${ar(p)}"></button>`}
 const tot=JEN(j)-JST(j)+1;h+=`<div class="jb"><header><span><b>الجزء ${ar(j)}</b> <small>${ar(n)}/${ar(tot)}</small></span><span style="display:flex;gap:4px"><button type="button" data-jz="${j}" data-v="1">✓ كله</button>${n?`<button type="button" data-jz="${j}" data-v="0">مسح</button>`:''}</span></header><div class="cells">${c}</div></div>`}
 $('jz').innerHTML=h;const m=memPages().length;$('mcount').textContent=`محفوظك: ${ar(m)} ${pw(m)} من ٦٠٤، منها ${ar(memPages().filter(p=>ago(S.pg[p].r)>21).length)} تحتاج مراجعة.`;renderPinfo()}
const PH0='<span class="qk">اختاري وجهًا من الخريطة لتظهر تفاصيله هنا.</span>';
function renderPinfo(){const pi=$('pinfo');if(!selP){pi.classList.remove('sheet');pi.innerHTML=PH0;return}pi.classList.add('sheet');const p=selP,g=S.pg[p]||{},h=H(p);
 const st=!h?'غير محفوظ':h<1?`جارٍ حفظه (${ar(Math.round(h*15))} من ١٥ سطرًا)`:'محفوظ';
 pi.innerHTML=`<button class="cls" data-pa="x" aria-label="إغلاق">×</button><b style="font-family:Amiri,serif;font-size:22px">ص ${ar(p)} · ${surTxt([p])}</b><div class="qk">الجزء ${ar(juzOf(p))} · ${st}${g.m?' · حُفظ '+hij(parse(g.m)):''}${g.r?' · آخر مراجعة '+(ago(g.r)===0?'اليوم':'قبل '+ar(ago(g.r))+' يوم'):''} · الأخطاء: ${ar(g.e||0)}</div>
 <div class="acts"><button class="btn" data-pa="mem">محفوظ</button><button class="btn o" data-pa="half">نصفه</button><button class="btn o" data-pa="none">غير محفوظ</button><button class="btn o" data-pa="rev">راجعتُه اليوم</button>${g.e?'<button class="btn o" data-pa="e0">صفّري الأخطاء</button>':''}<a class="btn o" style="display:inline-grid;place-items:center;text-decoration:none" href="https://quran.com/page/${p}" target="_blank" rel="noopener">افتحيه ↗</a></div>`}
$('jz').addEventListener('click',e=>{const c=e.target.closest('[data-p]'),j=e.target.closest('[data-jz]');
 if(c){selP=+c.dataset.p;renderMap()}
 if(j){const jj=+j.dataset.jz,v=+j.dataset.v;act(v?`الجزء ${ar(jj)} محفوظ`:`مُسح الجزء ${ar(jj)}`,()=>{for(let p=JST(jj);p<=JEN(jj);p++)setMem(p,v)},v?j:null)}});
function setMem(p,v){if(v){const g=S.pg[p]=S.pg[p]||{};if(H(p)<1){g.h=1}}else delete S.pg[p]}
$('pinfo').addEventListener('click',e=>{const b=e.target.closest('[data-pa]');if(!b)return;const p=selP,a=b.dataset.pa;if(a==='x'){selP=0;renderMap();return}
 act('حُدّث الوجه',()=>{const g=S.pg[p]=S.pg[p]||{};if(a==='mem'){g.h=1;g.m=g.m||T()}if(a==='half')g.h=.5;if(a==='none')delete S.pg[p];if(a==='rev'){g.h=g.h||1;g.r=T();g.n=(g.n||0)+1;day().r++}if(a==='e0')g.e=0})});
$('bA').innerHTML=$('bB').innerHTML=NAMES.map((n,i)=>`<option value="${i}">${ar(i+1)}. ${n}</option>`).join('');$('bA').value=77;$('bB').value=113;
const bulk=v=>{let a=+$('bA').value,b=+$('bB').value;if(b<a)[a,b]=[b,a];act(v?`حُدّدت من ${NAMES[a]} إلى ${NAMES[b]} محفوظة`:'أُزيل التحديد',()=>{for(let i=a;i<=b;i++)for(let p=SP[i];p<=surEnd(i);p++)setMem(p,v)},v?$('bOn'):null)};
$('bOn').onclick=()=>bulk(1);$('bOff').onclick=()=>bulk(0);

/* ---- exam ---- */
let ORDER=[],NEED=0;
const exHalf=()=>S.ex.a===10&&S.ex.h;
const jName=j=>j===10&&exHalf()?'آخر الجزء ١٠':'الجزء '+ar(j);
const examLeft=()=>Math.round((parse(S.ex.e)-today())/864e5);
function exScope(){const a=S.ex.a,b=S.ex.b,js=[];for(let j=a;j<=b;j++)js.push(j);
 const tail=js.filter(j=>j>=26).reverse(),head=js.filter(j=>j<26);ORDER=tail.length&&head.length?[...tail,...head]:js;NEED=js.length-(exHalf()?.5:0);
 RANGE[10]=exHalf()?'التوبة ١ ← ٩٢':'الأنفال ٤١ ← التوبة ٩٢'}
function build(){const st=parse(S.ex.s),ex=parse(S.ex.e),n=Math.round((ex-st)/864e5),W=$('warn');W.textContent='';
 if(!(n>=1)){W.innerHTML='<span style="color:var(--bad)">تاريخ الاختبار يجب أن يكون بعد تاريخ بداية المراجعة.</span>';return null}
 const cap=n*8,need=NEED,rounds=Math.max(1,Math.min(3,Math.floor(cap/need)));
 if(cap<need)W.innerHTML=`<span style="color:var(--bad)">الأيام المتاحة (${ar(n)}) تكفي لنحو ${ar(cap)} ${jw(cap)} والمطلوب ${ar(need)} بأربع ساعات يوميًا. وزّعتُ الأجزاء كلها عليها، فزيدي الوقت إن استطعتِ.</span>`;
 else if(rounds>1)W.innerHTML=`<span style="color:var(--ok)">عندك ${ar(n)} ${n>10?'يومًا':'أيام'}: الجدول فيه ${rounds===2?'مراجعتان كاملتان':'ثلاث مراجعات كاملة'} لأجزائك.</span>`;
 const sq=[];for(let r=1;r<=rounds;r++)ORDER.forEach(j=>sq.push([j,r]));
 const days=[];let k=0;for(let i=0;i<n;i++){const cnt=Math.ceil((sq.length-k)/(n-i)),items=sq.slice(k,k+cnt);k+=cnt;const hh=Math.ceil(items.length/2);days.push({d:addD(st,i),s:[['الجلسة الأولى',items.slice(0,hh)],['الجلسة الثانية · بعد العصر',items.slice(hh)]].filter(x=>x[1].length)})}
 days.forEach((x,i)=>{const nx=days.slice(i+1).find(y=>y.s.length);x.ear=nx?'قبل النوم: استمعي لـ '+nx.s[0][1].slice(0,3).map(([j])=>jName(j)).join('، '):'نوم مبكر، واستماع خفيف لأضعف جزء فقط'});
 return{days,ex}}
function renderExam(){exScope();const E=S.ex;$('exOn').checked=!!E.on;$('exBody').hidden=!E.on;$('exDays').hidden=!E.on;
 const sA=ST_ALL.find(x=>x[0]===E.a),sB=ST_ALL.find(x=>x[0]===E.b+1);$('jA').value=E.a;$('jB').value=E.b;$('half').checked=!!E.h;$('halfW').hidden=E.a!==10;
 $('hA').textContent=exHalf()?'من أول سورة التوبة':'يبدأ من '+sA[1];$('hB').textContent=E.b===30?'حتى سورة الناس':'ينتهي قبل '+sB[1];
 $('dS').value=E.s;$('dE').value=E.e;$('hS').textContent=hij(parse(E.s));$('hE').textContent=hij(parse(E.e));
 if(!E.on)return;const P=build();if(!P){$('daysGrid').innerHTML='';return}const t0=+today(),ex=P.ex;
 $('daysGrid').innerHTML=P.days.map((D,i)=>`<article class="card day rv" style="--i:${i}${+D.d===t0?';border:2px solid var(--gold)':''}"><span class="d">${hij(D.d)}${+D.d===t0?' · اليوم':''}</span><h3>${wd(D.d)}</h3>${D.s.map(s=>`<div class="sess"><b>${s[0]}</b><span class="t">ساعتان</span>${s[1].map(([j,r])=>{const e=E.err[j]||0,id=`r${r}j${j}`;return`<div class="j"><input type="checkbox" id="${id}" data-k="${id}"${E.done[id]?' checked':''}><label for="${id}">${jName(j)}${r>1?`<span class="r2">مراجعة ${ar(r)}</span>`:''}<small>${RANGE[j]} · <a href="https://quran.com/juz/${j}" target="_blank" rel="noopener">استماع</a></small></label><div class="er"><button type="button" data-e="${j}" data-d="-1" aria-label="إنقاص">−</button><span class="${e?'':'z'}">${ar(e)}</span><button type="button" data-e="${j}" data-d="1" aria-label="خطأ">+</button></div></div>`}).join('')}</div>`).join('')}<div class="ear"><b style="color:var(--gold)">الاستماع:</b> ${D.ear}</div></article>`).join('')+`<article class="card day"><span class="d">${hij(ex)}</span><h3>${wd(ex)} · الاختبار</h3><div class="sess"><b>٤٥ دقيقة صباحًا فقط</b><div class="ear">١٥ د: <a href="#train">بدايات الأجزاء والعائلات</a><br>٢٥ د: <a href="#log">سجل المواضع الصعبة</a><br>٥ د: دعاء وتوكّل</div></div></article>`;
 const c=ORDER.reduce((a,j)=>a+(E.done['r1j'+j]?(j===10&&exHalf()?.5:1):0),0);$('exbar').style.width=Math.min(100,c/NEED*100)+'%';$('exprog').textContent=`${ar(c)} من ${ar(NEED)} ${jw(NEED)} في المراجعة الأولى`;
 const w=Object.entries(E.err).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5);
 $('weak').innerHTML=w.length?`<b>أضعف الأجزاء حتى الآن:</b> ${w.map(([j,n])=>`<a href="https://quran.com/juz/${j}" target="_blank" rel="noopener">${jName(+j)}</a> (${ar(n)})`).join('، ')}. استمعي لها قبل النوم.`:'<span class="qk">عند تسجيل الأخطاء بزر + ستظهر هنا أضعف الأجزاء لتركّزي عليها.</span>'}
function renderExamBox(){const b=$('exbox');if(!S.ex.on){b.hidden=true;return}b.hidden=false;b.className='card excd rv';exScope();const dl=examLeft(),P=build(),D=P&&P.days.find(x=>+x.d===+today());
 const items=D?D.s.flatMap(s=>s[1]).map(([j,r])=>`${S.ex.done['r'+r+'j'+j]?'✓ ':''}${jName(j)}`).join('، '):'';
 b.innerHTML=`<div class="n">${dl>0?ar(dl):dl===0?'اليوم':'✓'}</div><div>${dl>0?(dl===1?'يوم على الاختبار':dl===2?'يومان على الاختبار':(dl<=10?'أيام':'يومًا')+' على الاختبار'):dl===0?'يوم الاختبار، بالتوفيق':'انتهى الاختبار'}</div>${items?`<p style="margin:.5em 0 0;color:#d3e0da">مراجعة اليوم: ${items}</p>`:''}<p style="margin:.4em 0 0"><a href="#exam">جدول الاختبار ←</a></p>`}
$('jA').innerHTML=$('jB').innerHTML=Array.from({length:30},(_,i)=>`<option value="${i+1}">الجزء ${ar(i+1)}</option>`).join('');
const exSave=()=>{save();renderExam();renderHome();renderHero();quizScope(true)};
$('exOn').onchange=e=>{S.ex.on=e.target.checked?1:0;exSave()};
$('daysGrid').addEventListener('change',e=>{if(e.target.dataset.k){S.ex.done[e.target.dataset.k]=e.target.checked;if(e.target.checked)burst(e.target);exSave()}});
$('daysGrid').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(!b)return;const j=b.dataset.e;S.ex.err[j]=Math.max(0,(S.ex.err[j]||0)+(+b.dataset.d));exSave()});
$('dS').onchange=e=>{if(e.target.value){S.ex.s=e.target.value;exSave()}};$('dE').onchange=e=>{if(e.target.value){S.ex.e=e.target.value;exSave()}};
const setJ=()=>{let a=+$('jA').value,b=+$('jB').value;if(b<a)[a,b]=[b,a];S.ex.a=a;S.ex.b=b;exSave()};$('jA').onchange=setJ;$('jB').onchange=setJ;
$('half').onchange=e=>{S.ex.h=e.target.checked;exSave()};
$('pre').onclick=e=>{const t=e.target.closest('[data-p]');if(!t)return;const[a,b,h]=t.dataset.p.split(',').map(Number);S.ex.a=a;S.ex.b=b;S.ex.h=!!h;exSave()};

/* ---- quiz ---- */
let SUR=new Set(),ST=ST_ALL,FAM=FAM_ALL,sig='',mode='next',cur=null,retry=[],streakQ=0;
function quizScope(force){const q=S.qs;let s=new Set(),st=[],note='';
 if(q==='mine'){for(let i=0;i<114;i++){let ok=true;for(let p=SP[i];p<=surEnd(i);p++)if(H(p)<1){ok=false;break}if(ok)s.add(i)}st=ST_ALL.filter(x=>H(JST(x[0]))>=1)}
 else if(q==='exam'){exScope();const a=S.ex.a,b=S.ex.b,h=exHalf();for(let i=(h?9:JS[a])-1;i<(b===30?114:JS[b+1]);i++)s.add(i);st=ST_ALL.filter(x=>x[0]>=(h?a+1:a)&&x[0]<=b)}
 if(q!=='all'&&s.size<3){note='أسئلة ترتيب السور من القرآن كاملًا لأن سورك المحفوظة كاملة قليلة بعد. ';s=new Set(NAMES.map((_,i)=>i))}
 if(q==='all')s=new Set(NAMES.map((_,i)=>i));
 if(st.length<4){if(q!=='all')note+='بدايات الأجزاء من القرآن كاملًا لأن محفوظك منها قليل بعد.';st=ST_ALL}
 SUR=s;ST=st;FAM=FAM_ALL.filter(f=>f[2].some(n=>s.has(NAMES.indexOf(n))));if(!FAM.length)FAM=FAM_ALL;$('qsNote').textContent=note;
 const ns=[...s].join()+'|'+st.map(x=>x[0]).join();if(ns!==sig||force){const ch=ns!==sig;sig=ns;if(ch){retry=[];mkDeck();fc();showQ();drawFam()}}}
function mk(){const r=retry.length&&Math.random()<.4?retry.shift():null;if(r&&r.m===mode)return r;
 if(mode==='next'||mode==='prev'){const nx=mode==='next';let c=[...SUR].filter(i=>nx?i<113&&SUR.has(i+1):i>0&&SUR.has(i-1));if(!c.length)c=[...Array(114).keys()].filter(i=>nx?i<113:i>0);
  const i=rnd(c),ai=nx?i+1:i-1,a=NAMES[ai];const near=shuffle([...Array(114).keys()].filter(k=>k!==i&&k!==ai&&Math.abs(k-i)<6)).slice(0,3).map(k=>NAMES[k]);
  return{m:mode,q:`ما السورة التي ${nx?'بعد':'قبل'} سورة «${NAMES[i]}»؟`,a,opts:shuffle([a,...near])}}
 if(mode==='start'){const x=rnd(ST),a='الجزء '+ar(x[0]);let o=shuffle(ST_ALL.filter(y=>y!==x&&Math.abs(y[0]-x[0])<6)).slice(0,3).map(y=>'الجزء '+ar(y[0]));return{m:mode,k:'هذه الآية بداية أي جزء؟',q:`﴿${x[2]}﴾`,a,opts:shuffle([a,...o]),info:x[1]}}
 if(mode==='juz'){const x=rnd(ST),a=x[1];const o=shuffle(ST_ALL.filter(y=>y!==x&&Math.abs(y[0]-x[0])<8)).slice(0,3).map(y=>y[1]);return{m:mode,q:`الجزء ${ar(x[0])} يبدأ من؟`,a,opts:shuffle([a,...o]),info:x[2]}}
 return{m:'fam',f:rnd(FAM),pick:[]}}
function showQ(){cur=mk();const b=$('qbox');b.style.animation='none';b.offsetHeight;b.style.animation='';
 if(cur.m==='fam'){b.innerHTML=`<div class="qk">رتّبي سور العائلة بالضغط عليها بالترتيب</div><div class="qq">${cur.f[0]}</div><div class="qk" style="margin-bottom:10px">${cur.f[1]}</div><div class="ord" id="ord"></div><div class="pool" id="pool">${shuffle(cur.f[2]).map(s=>`<button type="button">${s}</button>`).join('')}</div><div class="qf" id="qf"></div><div class="ctl"><button class="btn o" id="nx">سؤال آخر</button></div>`;
  $('pool').onclick=e=>{const t=e.target.closest('button');if(!t)return;const want=cur.f[2][cur.pick.length];
   if(t.textContent===want){cur.pick.push(want);t.remove();$('ord').insertAdjacentHTML('beforeend',`<button type="button">${want}</button>`);$('qf').textContent='';if(cur.pick.length===cur.f[2].length){$('qf').innerHTML='<span style="color:var(--ok)">ممتاز، العائلة كاملة!</span>';burst($('ord'));S.sc.r++;save();sc()}}
   else{$('qf').innerHTML=`<span style="color:var(--bad)">ليست «${esc(t.textContent)}». ماذا يأتي بعد ${cur.pick.length?esc(cur.pick[cur.pick.length-1]):'البداية'}؟</span>`;S.sc.w++;save();sc()}};
  $('nx').onclick=showQ;return}
 b.innerHTML=`${cur.k?`<div class="qk">${cur.k}</div>`:''}<div class="qq">${cur.q}</div><div class="opts">${cur.opts.map(o=>`<button type="button">${o}</button>`).join('')}</div><div class="qf" id="qf"></div>`;
 b.querySelector('.opts').onclick=e=>{const t=e.target.closest('button');if(!t||b.dataset.lock)return;b.dataset.lock=1;const ok=t.textContent===cur.a;
  b.querySelectorAll('.opts button').forEach(x=>{if(x.textContent===cur.a)x.classList.add('ok')});if(!ok){t.classList.add('no');retry.push(cur);streakQ=0;S.sc.w++}else{S.sc.r++;streakQ++;if(streakQ%5===0)burst(t)}save();sc();
  $('qf').innerHTML=(ok?`<span style="color:var(--ok)">صحيح${streakQ>2?' · '+ar(streakQ)+' متتالية!':''}</span>`:`<span style="color:var(--bad)">الجواب: ${esc(cur.a)}، سيعود لك السؤال قريبًا</span>`)+(cur.info?`<div class="qk">${cur.m==='juz'?'﴿'+cur.info+'﴾':cur.info}</div>`:'');
  setTimeout(()=>{delete b.dataset.lock;showQ()},ok?1100:2600)}}
function sc(){$('score').innerHTML=`<span>صحيح: <b>${ar(S.sc.r)}</b></span><span>خطأ: <b>${ar(S.sc.w)}</b></span><span>للمراجعة الآن: <b>${ar(retry.length)}</b></span>`}
$('modes').onclick=e=>{const t=e.target.closest('button');if(!t)return;mode=t.dataset.m;$('modes').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===t));showQ()};
$('qs').onchange=e=>{S.qs=e.target.value;save();quizScope()};
let deck=[];
function mkDeck(){deck=shuffle(ST.map(x=>x[0]).filter(j=>!S.known[j]));if(!deck.length)deck=shuffle(ST.map(x=>x[0]))}
function fc(){if(!deck.length)mkDeck();const j=deck[0],x=ST_ALL.find(y=>y[0]===j);$('fc').classList.remove('f');$('fcN').textContent=ar(j);$('fcA').textContent='﴿'+x[2]+'﴾';$('fcS').textContent='سورة '+x[1];$('dots').innerHTML=ST.map(y=>`<i class="${S.known[y[0]]?'k':''} ${y[0]===j?'c':''}"></i>`).join('')}
$('fcin').onclick=()=>$('fc').classList.toggle('f');$('fcin').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('fc').classList.toggle('f')}};
$('know').onclick=e=>{S.known[deck[0]]=1;save();deck.shift();if(!deck.length){if(ST.every(x=>S.known[x[0]]))burst(e.target);ST.forEach(x=>delete S.known[x[0]]);save();mkDeck()}fc()};
$('again').onclick=()=>{const j=deck.shift();deck.splice(Math.min(3,deck.length),0,j);fc()};
$('shuf').onclick=()=>{deck=shuffle(deck);fc()};
const drawFam=()=>{$('chain').innerHTML=FAM.map(f=>`<div class="fam"><h3>${f[0]}</h3><div class="hk">${f[1]}</div><div class="pills">${f[2].map(p=>`<span class="pill">${p}</span>`).join('<span class="arr">←</span>')}</div></div>`).join('')};

/* ---- log ---- */
const fillLj=()=>{const v=$('lj').value;$('lj').innerHTML=Array.from({length:30},(_,i)=>`<option value="${i+1}">الجزء ${ar(i+1)}</option>`).join('');if(v)$('lj').value=v};
function rl(){const L=S.log.slice().sort((a,b)=>(a.r>=3)-(b.r>=3)||a.j-b.j);
 $('items').innerHTML=L.length?L.map(x=>`<div class="it ${x.r>=3?'done':''}"><div><b>${esc(x.s)}</b><small>الجزء ${ar(x.j)}${x.n?' · '+esc(x.n):''}</small></div><div class="reps">${[1,2,3].map(k=>`<button type="button" class="${x.r>=k?'d':''}" data-id="${x.id}" data-k="${k}" aria-label="تكرار ${k}">${ar(k)}</button>`).join('')}<button type="button" class="x" data-del="${x.id}" aria-label="حذف">×</button></div></div>`).join(''):'<div class="empty">لا مواضع بعد. أضيفي أول موضع تتعثرين فيه.</div>'}
$('lf').onsubmit=e=>{e.preventDefault();S.log.push({id:Date.now(),j:+$('lj').value,s:$('ls').value.trim(),n:$('ln').value.trim(),r:0});save();$('ls').value='';$('ln').value='';rl()};
$('items').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.del){act('حُذف الموضع',()=>{S.log=S.log.filter(x=>x.id!=t.dataset.del)});return}const x=S.log.find(y=>y.id==t.dataset.id);x.r=x.r>=+t.dataset.k?+t.dataset.k-1:+t.dataset.k;if(x.r===3)burst(t);save();rl()};
$('cp').onclick=async()=>{const txt=S.log.map(x=>`الجزء ${x.j} — ${x.s}${x.n?' ('+x.n+')':''} — كررتها ${x.r}/3`).join('\n')||'السجل فارغ';try{await navigator.clipboard.writeText(txt);$('cpm').textContent='نُسخ السجل.'}catch(e){$('cpm').textContent='لم يتم النسخ تلقائيًا.'}};

/* ---- backup ---- */
$('nm').oninput=e=>{S.name=e.target.value.trim().slice(0,30);save();renderHero()};
const dump=()=>JSON.stringify({app:'rafiqa',v:1,at:new Date().toISOString(),data:S});
$('exCopy').onclick=async()=>{try{await navigator.clipboard.writeText(dump());$('exMsg').textContent='نُسخت. الصقيها في ملاحظاتك أو في الجهاز الآخر.'}catch(e){$('imTxt').value=dump();$('exMsg').textContent='لم يُسمح بالنسخ التلقائي، فوضعتُها في مربع الاستعادة تحت: حدّديها وانسخيها يدويًا.'}};
$('exDl').onclick=()=>{try{const u=URL.createObjectURL(new Blob([dump()],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='rafiqa-backup-'+T()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);$('exMsg').textContent='إن لم يبدأ التنزيل، استعملي زر النسخ.'}catch(e){$('exMsg').textContent='التنزيل غير متاح هنا، استعملي زر النسخ.'}};
function restore(txt){try{const o=JSON.parse(txt);const d=o.data||o;if(!d||typeof d!=='object'||!('pg' in d||'log' in d))throw 0;snap=JSON.stringify(S);S=d;norm();save();sig='';renderAll();quizScope(true);$('imMsg').textContent='تمت الاستعادة بنجاح.';toast('تمت الاستعادة',true)}catch(e){$('imMsg').textContent='النص غير صالح، تأكدي أنك نسختِ النسخة كاملة.'}}
$('imGo').onclick=()=>restore($('imTxt').value);
$('imFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>restore(r.result);r.readAsText(f)};
$('rsAll').onclick=()=>{$('rsW').innerHTML='<span>متأكدة؟ لا يمكن التراجع إلا من نسخة احتياطية.</span><button class="btn" id="rsYes" style="background:var(--bad);border-color:var(--bad)">نعم، امسحي</button><button class="btn o" id="rsNo">إلغاء</button>';
 $('rsYes').onclick=()=>{S={};norm();save();sig='';renderAll();quizScope(true);location.hash='#home'};$('rsNo').onclick=()=>{$('rsW').innerHTML='<button class="btn o" id="rsAll2" style="color:var(--bad);border-color:var(--bad)">مسح كل البيانات</button>';$('rsAll2').onclick=$('rsAll').onclick}};

/* ---- routing ---- */
function renderAll(){renderHero();renderHome();renderBq();renderPlan();renderMap();renderExam();rl();sc();quizScope();
 $('nm').value=S.name||'';const q=$('qs').querySelector(`[value="${S.qs}"]`);if(q)q.checked=true}
const VIEWS=['home','baqarah','plan','map','exam','train','timer','log','backup'];
function route(){let v=location.hash.slice(1);if(!VIEWS.includes(v))v='home';
 const go=()=>{document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id===v));document.querySelectorAll('#tabs a').forEach(a=>{const on=a.getAttribute('href')==='#'+v;a.classList.toggle('on',on);if(on)a.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});
  if(v==='home'){ensurePlan();renderHome()}if(v==='baqarah')renderBq()};
 go();const top=document.querySelector('.tabs').offsetTop;if(scrollY>top)scrollTo({top,behavior:'smooth'})}
addEventListener('hashchange',route);
fillLj();mkDeck();renderAll();drawFam();showQ();route();
setInterval(()=>{if(S.plan&&S.plan.d!==T()){renderAll()}},60000);
}
