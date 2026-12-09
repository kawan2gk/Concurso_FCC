const $=s=>document.querySelector(s);
const state={block:1,index:0,answers:{},completed:JSON.parse(localStorage.getItem('fccCompleted')||'{}'),review:false};
const letters=['A','B','C','D','E'];
const blockQuestions=n=>QUESTIONS.filter(q=>q.block===n);
function save(){localStorage.setItem('fccCompleted',JSON.stringify(state.completed));}
function renderHome(){
 $('#quizSection').classList.add('hidden');$('#resultSection').classList.add('hidden');
 const done=Object.values(state.completed).reduce((a,b)=>a+b.total,0), correct=Object.values(state.completed).reduce((a,b)=>a+b.score,0);
 $('#overallPercent').textContent=(done?Math.round(correct/done*100):0)+'%';
 $('#overallBar').style.width=(done/50*100)+'%';$('#answeredCount').textContent=done+' de 50 respondidas';$('#correctCount').textContent=correct+' acertos';
 $('#blocks').innerHTML='';
 for(let n=1;n<=5;n++){const r=state.completed[n];const card=document.createElement('button');card.className='block-card';card.innerHTML=`<div class="card-top"><span class="block-number">${String(n).padStart(2,'0')}</span><span class="status">${r?'Concluído':'Disponível'}</span></div><h3>Bloco ${n} · Hardware e Software</h3><p>10 questões · ${r?`${r.score}/10 acertos`:'Prática e revisão'}</p><div class="mini-track"><span style="width:${r?100:0}%"></span></div>`;card.onclick=()=>startBlock(n);$('#blocks').append(card);}
 window.scrollTo({top:0,behavior:'smooth'});
}
function startBlock(n){state.block=n;state.index=0;state.answers={};state.review=false;$('#resultSection').classList.add('hidden');$('#quizSection').classList.remove('hidden');$('#blockLabel').textContent='Bloco '+n;$('#quizTitle').textContent='Hardware e Software';renderQuestion();$('#quizSection').scrollIntoView({behavior:'smooth'});}
function renderQuestion(){
 const qs=blockQuestions(state.block),q=qs[state.index],chosen=state.answers[q.id];
 $('#questionCounter').textContent=`QUESTÃO ${state.index+1} DE 10`;$(`#blockScore`).textContent=Object.keys(state.answers).length+'/10';$('#blockBar').style.width=(Object.keys(state.answers).length*10)+'%';
 let html=`<div class="question-card"><div class="question-number">QUESTÃO ${q.id}</div><div class="question-text">${q.question}</div>`;
 q.options.forEach((op,i)=>{let cl='option'+(chosen===letters[i]?' selected':'');if(state.review){if(letters[i]===q.answer)cl+=' correct';else if(chosen===letters[i])cl+=' wrong';}
 html+=`<label class="${cl}"><input type="radio" name="answer" value="${letters[i]}" ${chosen===letters[i]?'checked':''} ${state.review?'disabled':''}><span class="letter">${letters[i]}</span><span>${op}</span></label>`;});
 if(state.review)html+=`<p><b>Gabarito: ${q.answer}.</b> ${q.explanation}</p>`;
 html+='</div>';$('#questionArea').innerHTML=html;
 if(!state.review)$('#questionArea').querySelectorAll('input').forEach(inp=>inp.addEventListener('change',e=>{state.answers[q.id]=e.target.value;renderQuestion();}));
 $('#prevQuestion').disabled=state.index===0;$('#nextQuestion').textContent=state.index===9?'Ir para finalizar':'Próxima questão';
 $('#finishArea').classList.toggle('hidden',state.index!==9||state.review);
 $('#nextQuestion').classList.toggle('hidden',state.review);
}
function finish(){const qs=blockQuestions(state.block);let score=0;qs.forEach(q=>{if(state.answers[q.id]===q.answer)score++;});state.completed[state.block]={score,total:10};save();showResult(score);}
function showResult(score){$('#quizSection').classList.add('hidden');$('#resultSection').classList.remove('hidden');$('#resultTitle').textContent='Bloco '+state.block+' concluído';$('#resultPercent').textContent=(score*10)+'%';$('#resultSummary').textContent=`Você acertou ${score} de 10 questões.`;$('#answerReview').innerHTML=blockQuestions(state.block).map((q,i)=>{let a=state.answers[q.id]||'Não respondida',ok=a===q.answer;return `<div class="review-item"><strong>Questão ${i+1} · <span class="review-tag ${ok?'good':'bad'}">${ok?'Correta':'Incorreta'}</span></strong><p>Sua resposta: ${a} · Gabarito: ${q.answer}. ${q.explanation}</p></div>`}).join('');$('#resultSection').scrollIntoView({behavior:'smooth'});}
$('#backHome').onclick=renderHome;$('#backBlocks').onclick=renderHome;$('#retryBlock').onclick=()=>startBlock(state.block);
$('#prevQuestion').onclick=()=>{state.index--;renderQuestion();};$('#nextQuestion').onclick=()=>{if(state.index<9){state.index++;renderQuestion();}else $('#finishArea').classList.remove('hidden');};
$('#finishBlock').onclick=finish;
$('#resetProgress').onclick=()=>{if(confirm('Deseja apagar todo o progresso salvo neste navegador?')){state.completed={};save();renderHome();}};
renderHome();
