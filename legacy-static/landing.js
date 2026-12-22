const questions=window.AFCAT_QUESTIONS||[];
const totalTopics=new Set(questions.map(q=>q.topic)).size;
const pyqs=questions.filter(q=>q.kind==='PYQ').length;
const practice=questions.length-pyqs;
document.querySelectorAll('#hero-question-count').forEach(e=>e.textContent=questions.length);
document.querySelectorAll('#hero-topic-count,#track-topic-count').forEach(e=>e.textContent=totalTopics);
document.querySelector('#track-pyq-count').textContent=pyqs;
document.querySelector('#track-practice-count').textContent=practice;
document.querySelector('#bank-pyq-count').textContent=pyqs;
document.querySelector('#bank-practice-count').textContent=practice;
const q=questions.find(item=>item.options?.length===4)||questions[0];
if(q){
 document.querySelector('#sample-topic').textContent=q.topic;
 document.querySelector('#sample-question').textContent=q.question;
 document.querySelector('#sample-type').textContent=q.kind==='Practice'?'PRACTICE SET':'PYQ';
 document.querySelector('#sample-source').textContent=`${q.source.toUpperCase()} · Q${q.number}`;
 document.querySelector('#sample-cta').href=`dashboard.html?topic=${encodeURIComponent(q.topic)}`;
 document.querySelector('#sample-options').innerHTML=q.options.map((option,i)=>`<div class="sample-option"><span>${String.fromCharCode(65+i)}</span><b>${escapeHtml(option)}</b></div>`).join('');
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
