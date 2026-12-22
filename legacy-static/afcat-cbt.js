const bank=window.AFCAT_QUESTIONS||[];
const answerKey='afcat-question-selections-v2';
const reviewKey='cadetdrill.review.v1';
const sessionKey='cadetdrill.session.v1';
const historyKey='cadetdrill.history.v1';
const params=new URLSearchParams(location.search);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch{return fallback}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let answers=read(answerKey,{}),session=read(sessionKey,null),reviewed;
const requestedTopic=params.get('topic');
const requestedFull=params.get('mode')==='full';
if(params.get('resume')==='1'&&session?.ids?.length&&!session.completed){/* resume saved session */}
else if(requestedFull){
 const topics=[...new Set(bank.map(q=>q.topic))];
 const byTopic=topics.map(topic=>bank.filter(q=>q.topic===topic));
 const picked=[];
 for(let round=0;picked.length<Math.min(50,bank.length);round++){
  let added=false;
  for(const qs of byTopic){if(qs[round]&&picked.length<Math.min(50,bank.length)){picked.push(qs[round]);added=true}}
  if(!added)break;
 }
 for(let i=picked.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[picked[i],picked[j]]=[picked[j],picked[i]]}
 session={id:`attempt-${Date.now()}`,topic:'all',mode:'full',ids:picked.map(q=>q.id),index:0,startedAt:Date.now(),completed:false,reviewIds:[]};
 localStorage.setItem(sessionKey,JSON.stringify(session));
}
else if(requestedTopic){
 const qs=bank.filter(q=>q.topic===requestedTopic);
 session={id:`attempt-${Date.now()}`,topic:requestedTopic,ids:qs.map(q=>q.id),index:0,startedAt:Date.now(),completed:false,reviewIds:[]};
 localStorage.setItem(sessionKey,JSON.stringify(session));
}else if(!session?.ids?.length||session.completed){
 session={id:`attempt-${Date.now()}`,topic:'all',ids:bank.map(q=>q.id),index:0,startedAt:Date.now(),completed:false,reviewIds:[]};
 localStorage.setItem(sessionKey,JSON.stringify(session));
}
session.index=Math.max(0,Math.min(Number(session.index)||0,session.ids.length-1));
if(session.mode==='full')answers=read(`cadetdrill.full.answers.${session.id}`,{});
const activeAnswerKey=session.mode==='full'?`cadetdrill.full.answers.${session.id}`:answerKey;
reviewed=new Set((session.reviewIds||[]).map(String));
let currentIndex=session.index;
const sessionQuestions=session.ids.map(id=>bank.find(q=>String(q.id)===String(id))).filter(Boolean);
if(!sessionQuestions.length){location.replace('dashboard.html');}

function save(){session.index=currentIndex;session.reviewIds=[...reviewed];localStorage.setItem(sessionKey,JSON.stringify(session));localStorage.setItem(activeAnswerKey,JSON.stringify(answers));localStorage.setItem(reviewKey,JSON.stringify([...reviewed]));}
function finish(){
 session.completed=true;session.completedAt=Date.now();session.index=currentIndex;save();
 const history=read(historyKey,[]).filter(item=>item.id!==session.id);
 history.unshift({id:session.id,topic:session.topic,mode:session.mode||'drill',ids:session.ids,startedAt:session.startedAt,completedAt:session.completedAt,reviewIds:session.ids.filter(id=>reviewed.has(String(id))),answers:Object.fromEntries(session.ids.filter(id=>answers[id]!==undefined).map(id=>[id,answers[id]])),answered:session.ids.filter(id=>answers[id]!==undefined).length,total:session.ids.length});
 localStorage.setItem(historyKey,JSON.stringify(history.slice(0,20)));
 location.href=`quiz-results.html?session=${encodeURIComponent(session.id)}`;
}
const title=session.mode==='full'?'Full Numerical Test':session.topic==='all'?'AFCAT Numerical Ability':session.topic;
document.querySelector('#workspace-title').textContent=session.mode==='full'?'Full Numerical Test':session.topic==='all'?'AFCAT question practice':session.topic;
document.title=`${title} — CadetDrill`;
document.querySelector('#section-count').textContent=sessionQuestions.length;
document.querySelector('#palette-total').textContent=sessionQuestions.length;
function elapsed(){const sec=Math.max(0,Math.floor((Date.now()-session.startedAt)/1000));const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;return h?`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}
function render(){
 const q=sessionQuestions[currentIndex];if(!q)return;
 const selected=answers[q.id];const isMarked=reviewed.has(String(q.id));
 document.querySelector('#question-number').textContent=String(q.number).padStart(2,'0');
 document.querySelector('#question-topic').textContent=q.topic;
 document.querySelector('#paper-source').textContent=`${q.kind==='Practice'?'PRACTICE':'PYQ'} · ${q.source}`;
 document.querySelector('#question-stem').textContent=q.question;
 document.querySelector('#workspace-options').innerHTML=q.options.map((option,i)=>`<button type="button" class="workspace-option ${selected===i?'selected':''}" data-choice="${i}" aria-pressed="${selected===i}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span class="option-copy">${esc(option)}</span><span class="option-check">${selected===i?'✓':''}</span></button>`).join('');
 document.querySelector('#answer-state').classList.toggle('has-answer',selected!==undefined);
 document.querySelector('#answer-state').innerHTML=selected!==undefined?`<span class="answer-state-icon">✓</span><span>Response saved · Option ${String.fromCharCode(65+selected)}</span>`:'<span class="answer-state-icon">○</span><span>Select an option to save your response</span>';
 document.querySelector('#question-progress').style.width=`${(currentIndex+1)/sessionQuestions.length*100}%`;
 const answered=sessionQuestions.filter(item=>answers[item.id]!==undefined).length;
 document.querySelector('#palette-answered').textContent=answered;
 document.querySelector('#palette-progress').style.width=`${answered/sessionQuestions.length*100}%`;
 document.querySelector('#palette-remaining').textContent=`${sessionQuestions.length-answered} unanswered`;
 document.querySelector('#question-palette').innerHTML=sessionQuestions.map((item,i)=>{
  const done=answers[item.id]!==undefined;const mark=reviewed.has(String(item.id));const label=`Question ${i+1}${done?', answered':''}${mark?', marked for review':''}${i===currentIndex?', current':''}`;
  return `<button type="button" class="palette-number ${i===currentIndex?'is-current':''} ${done?'is-answered':''} ${mark?'is-review':''}" data-index="${i}" aria-label="${label}" aria-current="${i===currentIndex?'step':'false'}">${String(i+1).padStart(2,'0')}${mark?'<span aria-hidden="true">⚑</span>':''}</button>`;
 }).join('');
 const markButton=document.querySelector('#mark-review');markButton.classList.toggle('is-marked',isMarked);markButton.innerHTML=isMarked?'<span aria-hidden="true">⚑</span> Marked for review':'<span aria-hidden="true">⚑</span> Mark for review';
 document.querySelector('#previous-question').disabled=currentIndex===0;
 const next=document.querySelector('#save-next');next.innerHTML=currentIndex===sessionQuestions.length-1?'Finish practice <span>✓</span>':'Save &amp; next <span>→</span>';
 document.querySelector('#elapsed-time').textContent=elapsed();
}
document.querySelector('#workspace-options').addEventListener('click',e=>{const button=e.target.closest('.workspace-option');if(!button)return;answers[sessionQuestions[currentIndex].id]=Number(button.dataset.choice);save();render()});
document.querySelector('#question-palette').addEventListener('click',e=>{const button=e.target.closest('.palette-number');if(!button)return;currentIndex=Number(button.dataset.index);save();render()});
document.querySelector('#previous-question').addEventListener('click',()=>{if(currentIndex>0){currentIndex--;save();render()}});
document.querySelector('#save-next').addEventListener('click',()=>{if(currentIndex<sessionQuestions.length-1){currentIndex++;save();render()}else finish()});
document.querySelector('#submit-session').addEventListener('click',finish);
document.querySelector('#palette-finish').addEventListener('click',finish);
document.querySelector('#clear-response').addEventListener('click',()=>{delete answers[sessionQuestions[currentIndex].id];save();render()});
document.querySelector('#mark-review').addEventListener('click',()=>{const id=String(sessionQuestions[currentIndex].id);reviewed.has(id)?reviewed.delete(id):reviewed.add(id);save();render()});
setInterval(()=>{document.querySelector('#elapsed-time').textContent=elapsed()},1000);
document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;if(e.key==='ArrowLeft'&&currentIndex>0){currentIndex--;save();render()}if(e.key==='ArrowRight'&&currentIndex<sessionQuestions.length-1){currentIndex++;save();render()}});
render();
