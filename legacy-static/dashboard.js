const questions=window.AFCAT_QUESTIONS||[];
const answerKey='afcat-question-selections-v2';
const sessionKey='cadetdrill.session.v1';
const historyKey='cadetdrill.history.v1';
const groups=[
 {name:'All topics',topics:null},
 {name:'Arithmetic',topics:['Profit, Loss and Discount','Percentage','Average','Simple and Compound Interest','Ratio, Proportion and Partnership','Mixture and Alligation','Problems on Ages']},
 {name:'Work & motion',topics:['Time and Work','Time, Speed and Distance (incl. Trains)','Boats and Streams','Pipes and Cisterns']},
 {name:'Numbers & algebra',topics:['Number System and Divisibility','HCF and LCM','Fractions, Decimals and Simplification','Algebra, Indices and Surds']},
 {name:'Geometry & data',topics:['Mensuration','Probability','Clocks','Statistics (Median)','Trigonometry (Heights and Distances)']}
];
const topicIcons={'Profit, Loss and Discount':'↗','Percentage':'%','Average':'μ','Simple and Compound Interest':'₹','Ratio, Proportion and Partnership':'∶','Mixture and Alligation':'◉','Problems on Ages':'◌','Time and Work':'◷','Time, Speed and Distance (incl. Trains)':'⇢','Boats and Streams':'≈','Pipes and Cisterns':'⌁','Number System and Divisibility':'#','HCF and LCM':'⌗','Fractions, Decimals and Simplification':'÷','Algebra, Indices and Surds':'x²','Mensuration':'⬡','Probability':'⁄','Clocks':'◷','Statistics (Median)':'▥','Trigonometry (Heights and Distances)':'△'};
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch{return fallback}};
const answers=read(answerKey,{});
let sourceFilter='all';
const topicNames=[...new Set(questions.map(q=>q.topic))].sort((a,b)=>a.localeCompare(b));
const topicParam=new URLSearchParams(location.search).get('topic');
document.querySelector('#metric-bank').textContent=questions.length;
document.querySelector('#all-num').textContent=questions.length;
document.querySelector('#pyq-num').textContent=questions.filter(q=>q.kind==='PYQ').length;
document.querySelector('#practice-num').textContent=questions.filter(q=>q.kind==='Practice').length;
document.querySelector('#metric-attempted').textContent=Object.keys(answers).filter(id=>questions.some(q=>String(q.id)===String(id))).length;
document.querySelector('#metric-topics').textContent=topicNames.filter(topic=>questions.some(q=>q.topic===topic&&answers[q.id]!==undefined)).length;
const session=read(sessionKey,null);
const resume=document.querySelector('#resume-button');
if(session?.ids?.length&&!session.completed){resume.href='afcat-cbt.html?resume=1';resume.innerHTML='Resume last session <span>→</span>';document.querySelector('#metric-next').textContent=session.mode==='full'?'Full mock':session.topic==='all'?'AFCAT practice':session.topic}
else{resume.href='afcat-cbt.html';resume.innerHTML='Browse all questions <span>→</span>'}

function esc(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function counts(topic){const qs=questions.filter(q=>q.topic===topic);return{all:qs,pyq:qs.filter(q=>q.kind==='PYQ'),practice:qs.filter(q=>q.kind==='Practice')}}
function renderTopics(){
 const query=document.querySelector('#topic-search').value.trim().toLowerCase();
 const selectedGroup=groups.find(g=>g.name===document.querySelector('.topic-tab.active')?.dataset.group)||groups[0];
 let topics=topicNames.filter(topic=>!selectedGroup.topics||selectedGroup.topics.includes(topic));
 if(query)topics=topics.filter(topic=>topic.toLowerCase().includes(query));
 topics=topics.map(topic=>({topic,qs:counts(topic)[sourceFilter]})).filter(item=>item.qs.length>0);
 document.querySelector('#topic-count-label').textContent=`${topics.length} TOPIC${topics.length===1?'':'S'}`;
 document.querySelector('#dashboard-topic-grid').innerHTML=topics.map(({topic,qs},i)=>{
  const pyq=qs.filter(q=>q.kind==='PYQ').length;const practice=qs.length-pyq;const done=qs.filter(q=>answers[q.id]!==undefined).length;
  return `<article class="topic-module" style="--delay:${i*18}ms"><div class="module-top"><span class="module-icon">${topicIcons[topic]||'∑'}</span><span class="module-arrow" aria-hidden="true">↗</span></div><h3>${esc(topic)}</h3><div class="module-count"><b>${qs.length}</b><span>QUESTIONS</span><i></i><span>${pyq} PYQ · ${practice} PRACTICE</span></div><div class="module-footer"><span>${done?`${done} of ${qs.length} answered`:'Ready for a first attempt'}</span><a href="afcat-cbt.html?topic=${encodeURIComponent(topic)}">Start drill <b>→</b></a></div></article>`;
 }).join('');
 document.querySelector('#empty-topics').classList.toggle('hidden',topics.length>0);
}
function renderRecent(){
 const history=read(historyKey,[]).slice(0,3);const container=document.querySelector('#recent-list');
 if(!history.length){container.innerHTML='<div class="empty-activity"><span class="activity-icon">◷</span><div><b>No completed sessions yet</b><span>Your finished topic drills will show up here.</span></div><a href="#dashboard-topic-grid">Start a drill →</a></div>';return}
 container.innerHTML=history.map(item=>`<a class="recent-row" href="quiz-results.html?session=${encodeURIComponent(item.id)}"><span class="recent-symbol">✓</span><span class="recent-main"><b>${esc(item.mode==='full'?'Full Numerical mock':item.topic==='all'?'AFCAT practice':item.topic)}</b><small>${new Date(item.completedAt).toLocaleString()}</small></span><span class="recent-score">${item.answered} / ${item.total}<small>answered</small></span><span class="recent-arrow">↗</span></a>`).join('');
}
function renderFocus(){
 const attempted=new Set(questions.filter(q=>answers[q.id]!==undefined).map(q=>q.topic));
 const focus=topicNames.filter(t=>!attempted.has(t)).slice(0,4);
 document.querySelector('#focus-list').innerHTML=focus.length?focus.map(t=>`<a class="focus-row" href="afcat-cbt.html?topic=${encodeURIComponent(t)}"><span class="focus-glyph">${topicIcons[t]||'∑'}</span><span><b>${esc(t)}</b><small>${counts(t).all.length} questions · not started</small></span><span>→</span></a>`).join(''):'<div class="focus-empty">You have started every topic in this bank. Keep practising to build your coverage.</div>';
}
document.querySelectorAll('.topic-tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelector('.topic-tab.active')?.classList.remove('active');tab.classList.add('active');sourceFilter=tab.dataset.filter;renderTopics()}));
document.querySelector('#topic-search').addEventListener('input',renderTopics);
document.querySelectorAll('.topic-tab').forEach(t=>t.dataset.group='All topics');
if(topicParam){document.querySelector('#topic-search').value=topicParam;}
renderTopics();renderRecent();renderFocus();
