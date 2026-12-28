'use strict';
(function(){
const bank=Array.isArray(window.VGK_BIBLE_QUESTIONS)?window.VGK_BIBLE_QUESTIONS:[];
const el=id=>document.getElementById(id);
const categories=['All topics','Genesis','Bible knowledge','Gospels','Advanced'];
let level='family',category='All topics',round=[],index=0,points=0,streak=0,best=0,answered=false,history=[],options=[];
function shuffle(values){const a=values.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function eligible(c=category){return bank.filter(q=>(level==='advanced'||!q.advanced)&&(c==='All topics'||q.category===c))}
function show(screen){for(const id of ['setup','play','results'])el(id).hidden=id!==screen;window.scrollTo({top:0,left:0,behavior:'instant'})}
function renderCategories(){
 el('categories').replaceChildren();
 for(const c of categories){
  const count=eligible(c).length;if(!count&&category===c)category='All topics';
  const b=document.createElement('button');b.type='button';b.className='category';b.setAttribute('aria-pressed',String(c===category));b.disabled=!count;b.append(document.createTextNode(c));const s=document.createElement('span');s.textContent=String(count);b.append(s);b.addEventListener('click',()=>{category=c;renderCategories();roundInfo()});el('categories').append(b);
 }
 for(const b of el('categories').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.firstChild.textContent===category));
}
function roundInfo(){const count=eligible().length;const len=el('roundLength').value;const n=len==='all'?count:Math.min(count,Number(len));el('roundInfo').textContent=count? n+' questions this round · '+count+' available in this topic':'No questions available.';el('startBtn').disabled=!n}
function start(list){if(!list.length)return;window.vgkUsage?.('game-start','bible-trivia');round=shuffle(list);index=0;points=0;streak=0;best=0;answered=false;history=[];show('play');renderQuestion()}
function newRound(){const list=shuffle(eligible());const n=el('roundLength').value;start(n==='all'?list:list.slice(0,Number(n)))}
function renderQuestion(){
 const q=round[index];if(!q){finish();return}
 answered=false;options=shuffle([q.answer,...q.distractors]);el('position').textContent=(index+1)+' / '+round.length;el('score').textContent=points;el('streak').textContent=streak;el('progress').max=round.length;el('progress').value=index;el('topicLabel').textContent=category;el('questionCategory').textContent=q.category;el('question').textContent=q.question;el('feedback').hidden=true;el('nextBtn').hidden=true;
 const holder=el('choices');holder.replaceChildren();options.forEach((value,i)=>{const b=document.createElement('button');b.type='button';b.className='choice';let letter=document.createElement('span');letter.className='letter';letter.textContent='ABCD'[i];letter.setAttribute('aria-hidden','true');let text=document.createElement('span');text.textContent=value;b.append(letter,text);b.addEventListener('click',()=>answer(value));holder.append(b)});el('question').focus({preventScroll:true})
}
function answer(value){
 if(answered||el('play').hidden)return;answered=true;const q=round[index];const correct=value===q.answer;
 if(correct){points++;streak++;best=Math.max(best,streak)}else streak=0;
 history.push({question:q,selected:value,correct});el('score').textContent=points;el('streak').textContent=streak;el('progress').value=index+1;
 [...el('choices').children].forEach((b,i)=>{b.disabled=true;if(options[i]===q.answer){b.classList.add('correct');b.setAttribute('aria-label',options[i]+', correct answer')}else if(options[i]===value){b.classList.add('wrong');b.setAttribute('aria-label',options[i]+', incorrect answer')}});
 el('feedbackTitle').textContent=correct?'Correct!':'Not quite. Correct answer: '+q.answer;
 el('feedbackReference').textContent=q.reference;el('feedback').hidden=false;el('nextBtn').textContent=(index===round.length-1?'See results':'Next question')+' →';el('nextBtn').hidden=false;el('nextBtn').focus({preventScroll:true});
}
function finish(){
 window.vgkUsage?.('game-complete','bible-trivia');show('results');const total=history.length;const pct=total?Math.round(points/total*100):0;el('resultHeading').textContent=pct===100?'Outstanding!':pct>=70?'Well done!':'Keep growing!';el('resultScore').textContent=points+' / '+total+' correct';el('resultMessage').textContent=pct===100?'A perfect round!':pct>=70?'Great work exploring Scripture.':'Every question is a chance to learn something new.';el('resultCorrect').textContent=pct+'%';el('resultStreak').textContent=best;el('retryBtn').hidden=history.every(x=>x.correct);el('reviewDetails').open=false;const list=el('reviewList');list.replaceChildren();
 history.forEach((item,i)=>{const box=document.createElement('div');box.className='review-item';let q=document.createElement('strong');q.textContent=(i+1)+'. '+item.question.question;let a=document.createElement('p');a.className=item.correct?'correct-text':'wrong-text';a.textContent=(item.correct?'Correct: ':'Your answer: ')+item.selected;box.append(q,a);if(!item.correct){let c=document.createElement('p');c.className='correct-text';c.textContent='Correct answer: '+item.question.answer;box.append(c)}let ref=document.createElement('p');ref.textContent=item.question.reference;box.append(ref);list.append(box)})
}
function setup(){show('setup');renderCategories();roundInfo()}
document.querySelectorAll('input[name=level]').forEach(x=>x.addEventListener('change',()=>{if(x.checked){level=x.value;renderCategories();roundInfo()}}));
el('roundLength').addEventListener('change',roundInfo);el('startBtn').addEventListener('click',newRound);el('nextBtn').addEventListener('click',()=>{if(!answered)return;index++;index>=round.length?finish():renderQuestion()});el('quitBtn').addEventListener('click',()=>{if(confirm('End this round and return to the menu?'))setup()});el('againBtn').addEventListener('click',setup);el('retryBtn').addEventListener('click',()=>{const missed=history.filter(x=>!x.correct).map(x=>x.question);start(missed)});
document.addEventListener('keydown',e=>{if(el('play').hidden||answered||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea,select'))return;const i='1234'.indexOf(e.key);if(i>=0){e.preventDefault();answer(options[i])}});
el('bankCount').textContent='· '+bank.length+' questions';setup();
})();
