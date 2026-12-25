(function(){
const KEY='my-little-diary-redesign-unlocked';
const BLANKS='my-little-diary-redesign-blank-pages';
const BANK=[
 ['01','我们第一次遇见是什么时候？','2022-07-04','date'],['02','我们经常见面的地方在哪里？','1','choice'],['03','你坚持让我先写完作业再说，不能成为我的红颜祸水，给我的（　）书上留下了好多留言。','历史','text'],['04','你在我的历史书里留言说，你想和我去（　），觉得那是个很美的城市。','c','choice'],['05','用一句话向我介绍这几年成长后的你。','','open'],['06','你最喜欢吃的东西？','','open'],['07','你最想去的地方？','','open'],['08','你最期待的未来或者未来的某一天？','','open'],['09','你最喜欢的一句话？','','open'],['10','解谜游戏：选择一个小挑战，写下你的答案。','','game'],['11','脑筋急转弯：什么东西明明是你的，别人却比你用得更多？','','game'],['12','看图猜成语：请根据页面上的小图案猜一个成语。','','game'],['13','诗句填空或找规律：完成今天的小挑战。','','game'],['14','你想对未来的我们说什么？','','open'],['15','你希望我在这一年怎么陪伴你？','','open'],['16','你最喜欢哪一朵花呢？','','open'],['17','这份礼物可以送出去！你愿意把快乐传下去吗？','','open'],['18','每一朵花，变成 the chain of love，希望带给你们快乐和美好。你想把这份快乐送给谁？','','open']
];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
function read(){try{return new Set(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){return new Set()}}
function save(s){localStorage.setItem(KEY,JSON.stringify([...s].sort()))}
function blanks(){try{return JSON.parse(localStorage.getItem(BLANKS)||'[]')}catch(e){return []}}
function saveBlanks(v){localStorage.setItem(BLANKS,JSON.stringify(v))}
function snow(){if($('.snow'))return;const n=document.createElement('div');n.className='snow';n.setAttribute('aria-hidden','true');for(let i=0;i<34;i++){const f=document.createElement('i');f.style.left=(Math.random()*100)+'%';f.style.animationDuration=(8+Math.random()*12)+'s';f.style.animationDelay=(-Math.random()*18)+'s';n.appendChild(f)}document.body.appendChild(n);if(!$('.holiday-scene')){const h=document.createElement('div');h.className='holiday-scene';h.textContent='🎄　☃︎';document.body.appendChild(h)}}
function turn(){document.body.classList.remove('turning');void document.body.offsetWidth;document.body.classList.add('turning')}
function pageSetup(state){
 snow();const sheet=$('.sheet'),q=$('.question-page');if(!sheet||!q)return;
 const back=$('.back',sheet),kick=$('.kicker',sheet),num=$('.page-no',sheet),memory=$('.memory',sheet),form=$('[data-question-form]',sheet),msg=$('[data-answer-message]',sheet),id=state.page;
 if(back){back.href='/ForMYq/#contents';back.textContent='↶ 回到手写目录';back.addEventListener('click',turn)}
 if($('.spread',sheet))return;
 const spread=document.createElement('div');spread.className='spread';
 const left=document.createElement('section');left.className='paper question-paper';[back,kick,num,q].forEach(n=>n&&left.appendChild(n));
 const right=document.createElement('section');right.className='paper reveal-paper';right.innerHTML='<div class="paperclip">⌇</div><div class="flower-card"><div class="tape"></div><figure><img alt="手工花"><figcaption></figcaption></figure><p class="trace-note">回答左页之后<br>这朵花会把秘密交给你</p></div><div class="right-footer">a page from our unfinished book · ☃</div>';
 const flower= $('.flower-card',right),img=$('img',right),cap=$('figcaption',right);img.src='/ForMYq/flower'+id+'.jpg';img.loading='lazy';cap.textContent='flower no. '+id+' · a little handmade bloom';
 if(memory){const old=$('.memory-photo',memory)||$('img',memory);if(old)old.src='/ForMYq/'+id+'.jpg';memory.classList.add('memory-panel');right.appendChild(memory)}
 spread.append(left,right);sheet.innerHTML='';sheet.appendChild(spread);
 const unlocked=read(),already=unlocked.has(id),open=(yes,text)=>{document.body.classList.toggle('is-unlocked',yes);if(flower)flower.hidden=yes;if(memory)memory.hidden=!yes;if(msg){msg.textContent=text||'';msg.classList.toggle('error',!yes&&!!text)}};
 open(already,already?'这一页已经打开啦，可以慢慢看。':'');
 if(state.prerequisite&&!unlocked.has(state.prerequisite)){if(form)$$('input,select,textarea,button',form).forEach(n=>n.disabled=true);if(msg)msg.textContent='请先解锁第 '+state.prerequisite+' 页，再回来打开这一页。';return}
 if(!form)return;
 form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form),mode=form.dataset.mode||state.mode||'open';let value=String(data.get('answer')||'').trim();let correct=value.length>0;if(mode==='date'||mode==='choice')correct=value===state.answer;if(!correct){if(msg){msg.textContent='这张小纸条好像没对上，再试一次。';msg.classList.add('error')}return}const now=read();now.add(id);save(now);open(true,mode==='open'||mode==='game'?'好的，我会好好记笔记的 ✦':'找到了。它现在属于我们的秘密收藏。');$$('input,select,textarea,button',form).forEach(n=>n.disabled=true);setTimeout(()=>memory&&memory.scrollIntoView({behavior:'smooth',block:'center'}),220)})
}
function renderDirectory(root,set){if(!root)return;root.innerHTML='';const open=BANK.filter(x=>set.has(x[0]));if(!open.length){root.innerHTML='<p class="empty-directory">这里现在还是空白的，像一页刚摊开的纸。</p>';return}open.forEach((x,i)=>{const a=document.createElement('a');a.className='directory-card';a.href='/ForMYq/'+x[0]+'/';a.style.setProperty('--tilt',((i%3)-1)*.8+'deg');a.innerHTML='<span>✿ '+x[0]+'</span><br>'+x[1]+'<small>已经写进目录 · 点开重读</small>';a.addEventListener('click',turn);root.appendChild(a)})}
function renderBlanks(){const root=$('[data-blank-pages]');if(!root)return;const data=blanks();root.innerHTML='';data.forEach((item,i)=>{const card=document.createElement('div');card.className='blank-card';const ta=document.createElement('textarea');ta.placeholder='写一点今天想分享的事……';ta.value=item.text||'';ta.addEventListener('input',()=>{data[i].text=ta.value;saveBlanks(data)});const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.setAttribute('aria-label','上传一张图片');const preview=document.createElement('img');if(item.image){preview.src=item.image;preview.alt='我夹进来的照片'}else preview.hidden=true;fi.addEventListener('change',()=>{const file=fi.files&&fi.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{data[i].image=reader.result;preview.src=reader.result;preview.hidden=false;saveBlanks(data)};reader.readAsDataURL(file)});card.append(ta,fi,preview);root.appendChild(card)})}
function homeSetup(){snow();const set=read(),count=$('[data-count]'),bar=$('.bar i'),dir=$('[data-unlocked-directory]');if(count)count.textContent=set.size+' / 18';if(bar)bar.style.width=(set.size/18*100)+'%';renderDirectory(dir,set);renderBlanks();const cover=$('.cover'),pages=$('.book-pages');function show(name){$$('.book-page',pages).forEach(p=>{p.hidden=p.dataset.section!==name;p.classList.toggle('active',p.dataset.section===name)});pages.hidden=false;cover.closest('.cover-shell').hidden=true;location.hash=name;turn();if(name==='contents'){renderDirectory(dir,read());renderBlanks()}}
 if(cover){cover.addEventListener('click',()=>show('intro'));if(location.hash==='#contents')show('contents')}
 $$('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
 $('.close-book')?.addEventListener('click',()=>{pages.hidden=true;cover.closest('.cover-shell').hidden=false;history.replaceState(null,'',location.pathname);turn()});
 $('.draw-question')?.addEventListener('click',()=>{const left=BANK.filter(x=>!read().has(x[0]));const box=$('[data-draw-result]');if(!left.length){box.textContent='十八页都已经写进这本书啦。';return}const x=left[Math.floor(Math.random()*left.length)];box.innerHTML='✦ 抽到第 '+x[0]+' 页：'+x[1]+'　<a href="/ForMYq/'+x[0]+'/">现在去回答 →</a>';box.querySelector('a').addEventListener('click',turn)});
 $('.add-blank')?.addEventListener('click',()=>{const d=blanks();d.push({text:'',image:''});saveBlanks(d);renderBlanks();const cards=$$('.blank-card');cards[cards.length-1]?.scrollIntoView({behavior:'smooth',block:'center'})});
}
const node=$('#page-state');if(node){let state={};try{state=JSON.parse(node.textContent)}catch(e){}if(state.view==='page')pageSetup(state);else homeSetup()}
})();
