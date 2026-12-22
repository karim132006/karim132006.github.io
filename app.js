const get=id=>document.getElementById(id);
const github='https://github.com/karim132006/';
const data=[
 ['Smart QR Attendance','smart-qr-attendance-system2','qr','#8560d7',['React','TypeScript','Supabase'],
 'A lecturer displays a QR code and sees the class list update as students check in. Search the list or export it to Excel and CSV.',
 'الدكتور بيعرض رمز QR وبيتابع تسجيل الطلاب لحظة بلحظة، ويقدر يبحث في الكشف أو يصدّره بصيغة Excel أو CSV.',
 'Open app','افتح التطبيق','https://smart-qr-attendance-system2.vercel.app/'],
 ['Maze Explorer','maze-explorer','maze','#1e9289',['Python','Pygame','NumPy'],
 'Compare BFS, Greedy and A* on the same maze. Move the goal and see how many cells each algorithm explores before it finds a route.',
 'قارن بين BFS وGreedy وA* على نفس المتاهة. غيّر نقطة النهاية وشوف كل خوارزمية زارت كام خلية قبل ما تلاقي الطريق.',
 'Windows release','نسخة ويندوز',github+'maze-explorer/releases/latest'],
 ['NFC Smart Attendance','nfc-smart-attendance','nfc','#2d73ae',['Android','Capacitor','Node.js'],
 'Students show a one-minute pass. Instructors can scan it with a camera or use NFC on compatible Android devices.',
 'الطالب بيعرض رمز صالح لدقيقة واحدة. المعيد بيمسحه بالكاميرا أو بيستخدم NFC على أجهزة أندرويد المتوافقة.',
 'Student view','شاشة الطالب','assets/student.png'],
 ['Smart Attendance · Local Server','smart-attendance-local-server','server','#86604c',['Node.js','Express','SQLite'],
 'A classroom computer hosts the app over private Wi-Fi. Records stay on that computer, ready to export after class.',
 'كمبيوتر واحد في المدرّج بيشغّل النظام على شبكة واي فاي خاصة، وبيحفظ السجلات محليًا لتصديرها بعد المحاضرة.',
 'Setup guide','دليل التشغيل',github+'smart-attendance-local-server/blob/main/PRIVATE-SETUP.md']
];
const stories=[
 ['Maze Explorer · CS302','Algorithm visualization','تجسيد الخوارزميات','I separated search time from playback time so students can slow down a search without changing the measurement. I checked BFS and A* against brute force on small mazes.','فصلت وقت البحث عن وقت العرض عشان الطالب يبطّأ الحركة من غير ما يغيّر القياس. واختبرت نتائج BFS وA* بمقارنتها بالبحث الشامل في متاهات صغيرة.'],
 ['Smart Attendance · Android & Web','Mobile check-in','تسجيل الحضور بالموبايل','I worked on student passes, class rosters and local storage. An automated test opens a session, checks in a student, verifies duplicate handling and exports a CSV.','اشتغلت على رموز الطلاب وكشوف المحاضرات والتخزين المحلي. كتبت اختبار بيفتح جلسة وبيسجّل طالب وبيتأكد من منع التكرار وبيصدّر كشف CSV.'],
 ['Smart QR Attendance · Web','Live attendance reporting','متابعة الحضور لحظيًا','I connected the dashboard to Supabase Realtime and replaced a fixed class-size assumption with average check-ins per lecture.','ربطت لوحة التحكم بتحديثات Supabase الفورية واستبدلت النسبة اللي كانت بتفترض عدد ثابت للطلاب بمتوسط الحضور الفعلي لكل محاضرة.'],
 ['SGU · Education','El Salehya El Gadidah University','جامعة الصالحية الجديدة','I’m studying at SGU. My coursework includes AI, mobile development, operating systems and computer architecture.','بدرس في جامعة الصالحية الجديدة، ومن المواد اللي بدرسها الذكاء الاصطناعي وتطوير تطبيقات الموبايل ونظم التشغيل ومعمارية الحاسب.']
];
const icons={'TypeScript':'typescript','React':'react','Node.js':'nodedotjs','Python':'python','Supabase':'supabase','SQLite':'sqlite','Android':'android','Git':'git','Tailwind CSS':'tailwindcss','Vite':'vite','Vercel':'vercel','GitHub':'github'};
const tool=name=>'<span dir="ltr"><img alt="" src="assets/icons/'+icons[name]+'.svg">'+name+'</span>';
get('tech').innerHTML=Object.keys(icons).slice(0,6).map(tool).join('');
const groups=[['Web & mobile','الويب والموبايل',['TypeScript','React','Tailwind CSS','Android']],['Backend & data','الخوادم والبيانات',['Node.js','Python','Supabase','SQLite']],['Development','أدوات التطوير',['Git','GitHub','Vite','Vercel']]];
const out='<svg><use href="#out"/></svg>';
let arabic=localStorage.getItem('km-lang')==='ar';
const tr=(en,ar)=>arabic?ar:en;
const labels=[...document.querySelectorAll('[data-ar]')].map(el=>[el,el.innerHTML]);
function render(){
 document.documentElement.lang=tr('en','ar');
 document.documentElement.dir=tr('ltr','rtl');
 document.title=tr('Karim Mohamed — Software Developer','كريم محمد — مطوّر برمجيات');
 get('lang').querySelector('span').textContent=tr('العربية','English');
 get('menu').ariaLabel=tr('Menu','القائمة');
 get('board').ariaLabel=tr('Isometric maze showing a shortest path','متاهة مجسّمة بتعرض أقصر طريق');
 get('discord').title=tr('Copy Discord username','انسخ اسم ديسكورد');get('discord').setAttribute('aria-label',get('discord').title+' karim132006');
 labels.forEach(([el,en])=>el.innerHTML=tr(en,el.dataset.ar));
 get('cards').innerHTML=data.map(([name,repo,image,color,tools,en,ar,link,linkAr,url],i)=>
 `<article class="card"><a class="shot" style="--glow:${color}" href="${github+repo}"><img src="assets/${image}.png" alt="${name}" loading="lazy"></a>
 <div class="description"><div class="title"><h3 dir="ltr"><a href="${github+repo}">${name}</a></h3><span>0${i+1}</span></div>
 <p>${tr(en,ar)}</p><div class="tags">${tools.map(t=>'<span>'+t+'</span>').join('')}</div>
 <div class="links"><a href="${url}">${tr(link,linkAr)}${out}</a><a href="${github+repo}">${tr('Source code','الكود')}${out}</a></div></div></article>`).join('');
 get('timeline').innerHTML=stories.map(([project,en,ar,details,detailsAr])=>`<article class="entry"><small>${project}</small><h3>${tr(en,ar)}</h3><p>${tr(details,detailsAr)}</p></article>`).join('');
 get('groups').innerHTML=groups.map(([en,ar,tools])=>`<div class="group"><h3>${tr(en,ar)}</h3><div class="tools">${tools.map(tool).join('')}</div></div>`).join('');
 if(get('board').dataset.steps) updateMetric();
}
function updateMetric(){let n=get('board').dataset.steps;get('metric').textContent=tr('BFS · '+n+' steps','BFS · '+n+' خطوة')}
render();
get('year').textContent=new Date().getFullYear();
get('lang').onclick=()=>{arabic=!arabic;localStorage.setItem('km-lang',tr('en','ar'));render();active()};
function menu(open){get('nav').classList.toggle('open',open);get('menu').setAttribute('aria-expanded',open)}
get('menu').onclick=()=>menu(!get('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!get('menu').contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const navlinks=[...get('nav').querySelectorAll('a')];
function active(){let current=navlinks.filter(a=>get(a.hash.slice(1)).getBoundingClientRect().top<=120).pop();navlinks.forEach(a=>a.classList.toggle('active',a===current))}
window.addEventListener('scroll',active,{passive:true});active();
get('discord').onclick=async()=>{
 try{await navigator.clipboard.writeText('karim132006');const t=get('discord').querySelector('span');t.textContent=tr('Copied!','تم النسخ');setTimeout(()=>t.textContent='karim132006',1900)}
 catch{window.prompt(tr('Discord username','اسم المستخدم على ديسكورد'),'karim132006')}
};
if(location.hash && get(location.hash.slice(1)))requestAnimationFrame(()=>get(location.hash.slice(1)).scrollIntoView({behavior:'instant'}));

