const bank=window.AFCAT_QUESTIONS||[];
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch{return fallback}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const answerKey='afcat-question-selections-v2',historyKey='cadetdrill.history.v1';
const requested=new URLSearchParams(location.search).get('session');
const history=read(historyKey,[]);
const session=history.find(item=>item.id===requested)||history[0]||null;
const savedAnswers=read(answerKey,{});
const answers=session?.mode==='full'?(session.answers||{}):savedAnswers;
let activeFilter='all';
let records=session?(session.ids||[]).map(id=>bank.find(q=>String(q.id)===String(id))).filter(Boolean):[];
const reviewed=new Set((session?.reviewIds||[]).map(String));

if(!session){
 document.querySelector('#results-title').innerHTML='Your next review<br><em>starts with a session.</em>';
 document.querySelector('#results-subtitle').textContent='Finish a topic drill to see your answers and practice coverage here.';
 document.querySelector('#completion-percent').textContent='—';
 document.querySelector('#completion-caption').textContent='No completed session';
 document.querySelectorAll('#result-answered,#result-unanswered,#result-marked').forEach(el=>el.textContent='0');
 document.querySelector('#result-time').textContent='—';
 document.querySelector('#review-list').innerHTML='<div class="empty-review"><span class="empty-review-mark">◷</span><b>No completed sessions yet</b><p>Your saved answers remain in the question bank. Finish a drill to get a review page.</p><a class="button button-primary" href="dashboard.html">Choose a topic <span>→</span></a></div>';
 document.querySelectorAll('#review-all-count,#review-answered-count,#review-marked-count,#review-unanswered-count').forEach(el=>el.textContent='0');
 document.querySelector('#review-count').textContent='0 questions';
 document.querySelector('#review-tabs').classList.add('hidden');
 document.querySelector('#review-empty').classList.add('hidden');
}else{
 const answered=records.filter(q=>answers[q.id]!==undefined).length;
 const unanswered=records.length-answered;
 const marked=records.filter(q=>reviewed.has(String(q.id))).length;
 const seconds=Math.max(0,Math.floor(((session.completedAt||Date.now())-session.startedAt)/1000));
 const duration=seconds>=3600?`${Math.floor(seconds/3600)}h ${Math.floor((seconds%3600)/60)}m`:`${Math.floor(seconds/60)}m ${seconds%60}s`;
 document.querySelector('#results-title').innerHTML='Practice complete.<br><em>Coverage, not a score.</em>';
 document.querySelector('#results-subtitle').textContent=`${session.mode==='full'?'AFCAT Numerical Ability · Full mixed mock':session.topic==='all'?'AFCAT Numerical Ability':session.topic} · ${records.length} questions in this session`;
 document.querySelector('#completion-percent').textContent=records.length?`${Math.round(answered/records.length*100)}%`:'—';
 document.querySelector('#completion-caption').textContent=`${answered} of ${records.length} answered`;
 document.querySelector('#result-answered').textContent=answered;
 document.querySelector('#result-unanswered').textContent=unanswered;
 document.querySelector('#result-marked').textContent=marked;
 document.querySelector('#result-time').textContent=duration;
 document.querySelector('#retry-session').href=session.mode==='full'?'afcat-cbt.html?mode=full':session.topic==='all'?'afcat-cbt.html':`afcat-cbt.html?topic=${encodeURIComponent(session.topic)}`;
 document.querySelector('#review-all-count').textContent=records.length;
 document.querySelector('#review-answered-count').textContent=answered;
 document.querySelector('#review-marked-count').textContent=marked;
 document.querySelector('#review-unanswered-count').textContent=unanswered;
 document.querySelector('#review-count').textContent=`${records.length} question${records.length===1?'':'s'}`;
 renderReview();
}

function renderReview(){
 let rows=records.filter(q=>activeFilter==='all'||(activeFilter==='answered'&&answers[q.id]!==undefined)||(activeFilter==='unanswered'&&answers[q.id]===undefined)||(activeFilter==='review'&&reviewed.has(String(q.id))));
 document.querySelector('#review-list').innerHTML=rows.map((q,index)=>{
  const choice=answers[q.id];const marked=reviewed.has(String(q.id));
  return `<article class="review-item"><div class="review-item-top"><span class="review-q-number">Q${String(q.number).padStart(2,'0')}</span><span class="review-topic">${esc(q.topic)}</span><span class="review-source">${q.kind==='Practice'?'PRACTICE':'PYQ'} · ${esc(q.source)}</span>${marked?'<span class="review-flag">⚑ REVIEW</span>':''}<span class="response-state ${choice===undefined?'state-open':'state-done'}">${choice===undefined?'NOT ANSWERED':'YOUR RESPONSE'}</span></div><h3>${esc(q.question)}</h3><div class="review-answer-grid">${q.options.map((option,i)=>`<div class="review-answer ${choice===i?'review-answer-selected':''}"><span>${String.fromCharCode(65+i)}</span><b>${esc(option)}</b>${choice===i?'<i aria-label="Your selection">✓</i>':''}</div>`).join('')}</div></article>`;
 }).join('');
 document.querySelector('#review-empty').classList.toggle('hidden',rows.length>0);
}
document.querySelectorAll('.review-tab').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.review-tab.active')?.classList.remove('active');button.classList.add('active');activeFilter=button.dataset.filter;renderReview()}));
