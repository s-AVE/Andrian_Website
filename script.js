/* Andrian Wijaya portfolio */
'use strict';
{
const P=[
 {g:'work',t:'PPL Deep-Dive Supervision',tag:'Field research · Directorate of PPG · 2026',img:'assets/ppl-supervision-2026.jpg',d:'Supervised teaching practicum at 12 teacher education institutions: interviews with university supervisors and focus groups with mentor and pre-service teachers, logged in KoboToolbox. Mapped feedback quality across 8 dimensions to help institutions work toward "Unggul" accreditation.',l:[]},
 {g:'work',t:'PPG Survey Analysis: Learning to Behavior',tag:'Looker Studio · Ministry of Education',img:'assets/data-studio-4level-2025.png',d:'Graduate survey results across teacher training institutions, from learning to on-the-job behavior.',l:[['Open dashboard','https://lookerstudio.google.com/reporting/e1e56b32-b0c2-4dc9-8e57-a4bcc0229d34']]},
 {g:'work',t:'PPG Site Visit Scoring Model',tag:'Excel · Ministry of Education',img:'assets/visitasi2025.png',d:'Scores institutions on capacity, process, staff performance and impact for on-site evaluation reports.',l:[['Open spreadsheet','https://docs.google.com/spreadsheets/d/1S57F2rrX9okcUMJiEQBxTyAeD0PK2oEv9PkakxDlNPo/edit?usp=sharing']]},
 {g:'work',t:'Evaluation Report: School Counseling Training',tag:'Analysis report · Ministry of Education',img:'assets/monev-bk.png',d:'Participant satisfaction and observation analysis for a national teacher training program.',l:[['Read report','https://drive.google.com/file/d/1RGs1C9gyQ_GBABfan7qRygGDowwCGqRL/view?usp=drive_link']]},
 {g:'work',t:'Evaluation Report: AI-Integrated Literacy & Numeracy',tag:'Analysis report · Ministry of Education',img:'assets/monev-litnum.png',d:'Kirkpatrick Level 1–2 evaluation with pre/post test gains by participant group.',l:[['Read report','https://drive.google.com/file/d/1b5rdyc_YBjAYODaUi2CaU9e2tM3ApVNk/view?usp=drive_link']]},
 {g:'bi',t:'Teacher Performance Analysis',tag:'Looker Studio · Case study',img:'assets/teacher_performance_analysis.png',d:'24 teachers, 16 metrics, 2 branches: cleaned, scored and visualized end to end.',l:[['Open dashboard','https://lookerstudio.google.com/reporting/68b9252b-a368-47ea-a0f0-03ad10c1818f/page/bLy0F']]},
 {g:'bi',t:'Maven Market Sales Performance',tag:'Power BI',img:'assets/maven_market.png',d:'Sales health, product efficiency, and customer and store behavior.',l:[['GitHub','https://github.com/s-AVE/MavenMarketDashboard/tree/main'],['Presentation','https://drive.google.com/file/d/1IVkF6uMBL4_5o6Nk7sShLT1ohLwlm4YP/view?usp=sharing']]},
 {g:'bi',t:'Adventure Works Sales Dashboard',tag:'Power BI',img:'assets/adventure_works.png',d:'Sales, customer segments and product detail for a bike retailer, 2020–2022.',l:[['GitHub','https://github.com/s-AVE/AdventureWorksCompany'],['Presentation','https://drive.google.com/file/d/1QMCVEVgeFBn6A2lgMJGXR0v4f4uFuVMS/view?usp=sharing']]},
 {g:'bi',t:'Financial Budget vs Actual',tag:'Power BI',img:'assets/financial_dashboard.png',d:'Budget variance and utilization by project and account, 2019–2024.',l:[['GitHub','https://github.com/s-AVE/Financial-Dashboard']]},
 {g:'sql',t:'Advanced SQL Problem Set',tag:'SQL · MySQL',img:'assets/mysql-assignment.png',d:'Window functions, CTEs, recursive CTEs and conditional aggregation.',l:[['GitHub','https://github.com/s-AVE/MySQL-Assignment']]},
 {g:'sql',t:'Sports Player Trends in SQL',tag:'SQL · MySQL',img:'assets/mysql-project.png',d:'How player salaries, schools and physical stats changed across decades and teams.',l:[['GitHub','https://github.com/s-AVE/SQL-project-analysis'],['Presentation','https://drive.google.com/file/d/1HlOmTDGgvdFjq0jB2SSO1xof6wfVr956/view?usp=sharing']]}
];
const I={
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
 db:'<ellipse cx="12" cy="5" rx="8" ry="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" stroke="currentColor" stroke-width="2" fill="none"/>',
 clip:'<rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M9 4V2h6v2M9 11h6M9 15h4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
 q:'<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" fill="none"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 broom:'<path d="M4 20h16M7 20l2-8h6l2 8M12 12V3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" stroke="currentColor" stroke-width="2" fill="none"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" fill="none"/>'
};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const S=[
 ['chart','Dashboard development','Interactive Power BI and Looker Studio dashboards with clear KPIs, filters and drill-downs.'],
 ['db','SQL & data cleaning','Querying, joining and cleaning messy tables in MySQL and SQL Server into analysis-ready data.'],
 ['clip','M&E and survey analysis','Survey and instrument design, Kirkpatrick-style evaluation, and reports with recommendations.'],
 ['bolt','Workflow automation','Google Apps Script and Sheets tools that replace manual tracking with live, reliable data.']
];
document.getElementById('svc').innerHTML=S.map(([i,t,d])=>`<article class="svc"><div class="ico">${svg(i)}</div><h3>${t}</h3><p>${d}</p></article>`).join('');

const ST=[
 ['q','Understand','Clarify the question and the decision it supports.'],
 ['db','Collect','Design instruments or gather data from every source.'],
 ['broom','Clean','Fix gaps, duplicates and formats so numbers can be trusted.'],
 ['eye','Visualize','Build dashboards that show the story at a glance.'],
 ['bulb','Recommend','Turn findings into clear, actionable next steps.']
];
document.getElementById('steps').innerHTML=ST.map(([i,t,d])=>`<div class="step"><div class="ico">${svg(i)}</div><div><h3>${t}</h3><p>${d}</p></div></div>`).join('');

// Marquee rows: each row lists every project, then a hidden copy so the loop is seamless
const card=(p,i,dup)=>`<a href="#p${i}" data-p="${i}"${dup?' aria-hidden="true" tabindex="-1"':''}><img src="${esc(p.img)}" alt="" loading="lazy"><span>${esc(p.t)}</span></a>`;
const row=(id,order)=>{const set=d=>order.map(i=>card(P[i],i,d)).join('');document.getElementById(id).innerHTML=`<div class="trk">${set(false)}${set(true)}</div>`};
const idx=P.map((_,i)=>i);
row('mq1',idx);
row('mq2',[...idx].reverse());
const strip=document.querySelector('.strip'),tog=document.getElementById('mqToggle');
tog.addEventListener('click',()=>{const p=strip.classList.toggle('paused');tog.setAttribute('aria-pressed',String(p));tog.textContent=p?'Play':'Pause'});
strip.addEventListener('click',e=>{
 const a=e.target.closest('a[data-p]');if(!a)return;
 e.preventDefault();
 draw('all');
 const el=document.getElementById('p'+a.dataset.p);
 el.scrollIntoView({behavior:'smooth',block:'center'});
 el.classList.add('hl');setTimeout(()=>el.classList.remove('hl'),2000);
});

const T=[['all','All'],['work','Real-world work'],['bi','Dashboards'],['sql','SQL']];
const tabs=document.getElementById('tabs'),grid=document.getElementById('pgrid');
const draw=g=>{
 tabs.innerHTML=T.map(([k,n])=>`<button type="button" data-k="${k}" aria-pressed="${k===g}">${n}</button>`).join('');
 grid.innerHTML=P.map((p,i)=>({...p,i})).filter(p=>g==='all'||p.g===g).map(p=>`<article class="proj" id="p${p.i}"><img src="${esc(p.img)}" alt="Screenshot of ${esc(p.t)}" loading="lazy"><div class="b"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="ln">${p.l.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join('')}</div></div></article>`).join('');
};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)draw(b.dataset.k)});
draw('all');

const TK=[['Excel',95,'Advanced formulas, models'],['Power BI',90,'DAX, data modeling'],['SQL',85,'MySQL, SQL Server'],['Looker Studio',85,'Survey dashboards'],['SPSS',82,'Statistical analysis']];
document.getElementById('tools').innerHTML=TK.map(([n,p,d])=>`<div class="tool"><div class="ringp" style="--p:${p}" role="img" aria-label="${n} ${p}%"><b>${p}%</b></div><h3>${n}</h3><p>${d}</p></div>`).join('');

const E=[
 ['Jun 2026 – Present','Academic Operations Junior Associate (Data & Systems)','Seven Retail — Sparks Preschool',[
  'Managed academic data for 15 preschool centers and 1,500 students, covering more than 277,000 assessment scores. I made sure the data was complete and accurate before 98% of student reports went out to parents.',
  'Moved data out of scattered spreadsheets into structured databases. I designed the data fields for student records, attendance and parent-teacher meetings, so the data could be searched and reported on.',
  'Gave leadership weekly data reports on progress at each center, report delivery and bottlenecks. I used the data to forecast server storage, which supported the approval of a server costing about Rp2.9 million a year.',
  'Leading the migration of all academic data and 10,000+ photos to the new server, one term at a time, ahead of the February 2027 deadline. I also turned 24 academic data needs into requirements for the company-wide ERP.'
 ]],
 ['Feb 2024 – Dec 2025','Data Analyst','Ministry of Primary and Secondary Education','Analyzed monitoring and evaluation data for the Teacher Professional Education (PPG) program across 177 institutions, and turned it into reports and recommendations for senior management.'],
 ['May 2024 – Nov 2024','Project Management Officer','Regional Education Consortium (KPD)','Translated stakeholder needs into system requirements and wireframes, and led quality control.'],
 ['Aug 2022 – Dec 2022','Project Assistant Intern','PT Hashmicro Solusi Indonesia','Coordinated 3 teams across 9 projects and reduced project costs by 30% through better scheduling.']
];
document.getElementById('tl').innerHTML=E.map(([d,t,o,x])=>`<li><span class="d">${d}</span><h3>${t}</h3><div class="o">${o}</div>${Array.isArray(x)?`<ul class="tlb">${x.map(s=>`<li>${s}</li>`).join('')}</ul>`:`<p>${x}</p>`}</li>`).join('');

const C=[
 ['Data Analysis: Full Stack Intensive Bootcamp (MySkill)','https://drive.google.com/file/d/1w-WSSxmMFIr1kED8RQWHRNTqPDN4suq6/view?usp=sharing'],
 ['Microsoft Power BI (Udemy)','https://ude.my/UC-04de9a03-1302-4cdd-9229-fdf12ae29ff4/'],
 ['Advance SQL Querying (Udemy)','https://ude.my/UC-45c3e16e-84b0-43d0-a8c2-8bf4d61d92b7'],
 ['Membangun Start-Up Business Edupreneur di Era Digital (UPI)','https://drive.google.com/file/d/1Xz9fVkSc0SCpnrE37SEvW_MEeRM3huQ1/view?usp=sharing']
];
document.getElementById('certs').innerHTML=C.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('');

const f=document.getElementById('cform'),note=document.getElementById('fnote'),sb=f.querySelector('button[type=submit]');
const say=(m,ok)=>{note.style.color=ok?'var(--ok)':'#ff8a8a';note.textContent=m};
f.addEventListener('submit',async e=>{
 e.preventDefault();
 const v=id=>document.getElementById(id).value.trim();
 const data={name:v('fname'),email:v('femail'),subject:v('fsubj'),message:v('fmsg')};
 const err=!data.name?'Please enter your name.':!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)?'Please enter a valid email.':data.message.length<20?'Please write at least 20 characters.':'';
 if(err){say(err,false);return}
 sb.disabled=true;sb.textContent='Sending…';
 try{
  const r=await fetch('https://formspree.io/f/maqvpkwl',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
  if(r.ok){f.reset();say("Thanks! Your message was sent. I'll reply soon.",true)}
  else say('Something went wrong. Please try again, or email me directly.',false);
 }catch{say('Connection error. Please try again, or email me directly.',false)}
 finally{sb.disabled=false;sb.textContent='Send message'}
});
}
