(function(){
const KEY='my-little-diary-unlocked';
function read(){try{return new Set(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){return new Set()}}
function save(s){localStorage.setItem(KEY,JSON.stringify(Array.from(s).sort()))}
function pageSetup(state){
 const sheet=document.querySelector('.sheet'),q=document.querySelector('.question-page'); if(!sheet||!q)return;
 const back=sheet.querySelector('.back'),kick=sheet.querySelector('.kicker'),num=sheet.querySelector('.page-no'),memory=sheet.querySelector('.memory');
 if(back) {back.href='/ForMYq/#contents';back.textContent='↶ 回到目录'}
 if(!sheet.querySelector('.spread')){
  const spread=document.createElement('div');spread.className='spread';
  const left=document.createElement('section');left.className='paper question-paper';
  [back,kick,num,q].forEach(n=>n&&left.appendChild(n));
  const right=document.createElement('section');right.className='paper reveal-paper';
  right.innerHTML='<div class="paperclip">⌇</div><div class="flower-card"><div class="tape"></div><figure><img alt="手工花"><figcaption></figcaption></figure><p class="trace-note">回答左页之后<br>这朵花会把秘密交给你</p></div><div class="right-footer">a page from our unfinished book · ☃</div>';
  const img=right.querySelector('.flower-card img'),cap=right.querySelector('figcaption'),id=state.page;
  img.src='/ForMYq/flower'+id+'.jpg';img.loading='lazy';cap.textContent='flower no. '+id+' · a little handmade bloom';
  if(memory){const old=memory.querySelector('img');if(old)old.src='/ForMYq/'+id+'.jpg';right.appendChild(memory)}
  spread.append(left,right);sheet.innerHTML='';sheet.appendChild(spread);
 }
 const f=document.querySelector('[data-question-form]'),msg=document.querySelector('[data-answer-message]'),mem=document.querySelector('.memory'),unlocked=read(),already=unlocked.has(state.page);
 function reveal(open,text){document.body.classList.toggle('is-unlocked',open);if(mem)mem.hidden=!open;if(msg){msg.textContent=text||'';msg.classList.toggle('error',!open&&!!text)}}
 reveal(already,already?'这一页已经打开啦，可以慢慢看。':'');
 if(state.prerequisite&&!unlocked.has(state.prerequisite)){if(f)f.querySelectorAll('input,select,button').forEach(n=>n.disabled=true);if(msg)msg.textContent='请先解锁第 '+state.prerequisite+' 页，再回来打开这一页。';return}
 f&&f.addEventListener('submit',function(e){e.preventDefault();const value=String(new FormData(f).get('answer')||'').trim(),mode=f.dataset.mode;let correct=value.length>0;if(mode==='date'||mode==='choice')correct=value===state.answer;if(!correct){msg.textContent='这张小纸条好像没对上，再试一次。';msg.classList.add('error');return}const now=read();now.add(state.page);save(now);reveal(true,mode==='open'||mode==='game'?'好的，我会好好记笔记的 ✦':'找到了。它现在属于我们的秘密收藏。');f.querySelectorAll('input,select,button').forEach(n=>n.disabled=true);setTimeout(function(){mem&&mem.scrollIntoView({behavior:'smooth',block:'center'})},250)})
}
function homeSetup(){const set=read(),bar=document.querySelector('.bar i'),count=document.querySelector('[data-count]');document.querySelectorAll('.toc-grid a').forEach(a=>{const open=set.has(a.dataset.page);a.classList.toggle('open',open);const st=a.querySelector('.state');if(st)st.textContent=open?'已打开':'未打开'});if(bar)bar.style.width=(set.size/18*100)+'%';if(count)count.textContent=set.size+' / 18 pages opened';const cover=document.querySelector('.cover'),toc=document.querySelector('.toc');if(cover&&toc){cover.onclick=function(){cover.hidden=true;toc.hidden=false;location.hash='contents'};if(location.hash==='#contents'){cover.hidden=true;toc.hidden=false}document.querySelector('.close-book')?.addEventListener('click',function(){toc.hidden=true;cover.hidden=false;history.replaceState(null,'',location.pathname)})}}
const node=document.getElementById('page-state');if(node){const state=JSON.parse(node.textContent);if(state.view==='page')pageSetup(state);else homeSetup()}
})();



