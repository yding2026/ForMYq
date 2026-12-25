(() => {
  'use strict';
  const BASE = '/ForMYq/';
  const oldPage = location.pathname.match(/\/ForMYq\/(\d{2})\/?$/);
  if (oldPage) {
    location.replace(BASE+'#page='+oldPage[1]);
    return;
  }
  const UNLOCK_KEY = 'my-little-diary-redesign-unlocked';
  const ANSWER_KEY = 'for-myq-answers-v2';
  const ORDER_KEY = 'for-myq-unlock-order-v2';
  const LEGACY_BLANK_KEY = 'my-little-diary-redesign-blank-pages';
  const DB_NAME = 'for-myq-blankbook-v2';
  const q = (s, root = document) => root.querySelector(s);
  const make = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const DATA = [
    {id:'01',series:'我们之间的往事',question:'我们第一次遇见是什么时候？',mode:'date',answer:'2022-07-04',memory:['生日小聚','蛋糕先替我们把愿望点亮啦。']},
    {id:'02',series:'我们之间的往事',question:'我们经常见面的地方在哪里？',mode:'choice',answer:'1',choices:['城南边上的两家咖啡店','餐厅','城南','游乐园'],memory:['小小爱心','把今天折成一颗小小的爱心。']},
    {id:'03',series:'我们之间的往事',question:'你坚持让我先写完作业再说，不能成为我的红颜祸水，给我的（　）书上留下了好多留言。',mode:'text',answer:'历史',memory:['双倍快乐','一人一个耶，快乐刚好两份。']},
    {id:'04',series:'我们之间的往事',question:'你在我的历史书里留言说，你想和我去（　），觉得那是个很美的城市。',mode:'choice',answer:'c',choices:['洛阳','海南','重庆'],prerequisite:'03',memory:['靠近一点','有朋友在身边，冬天也变软了。']},
    {id:'05',series:'成长中的我们',intro:'我们都在不断成长，让我多多了解过去的、现在的、将来的你吧！',question:'用一句话向我介绍这几年成长后的你。',mode:'open',memory:['今日默契','如果不能相互注视，那就让我们一同望向远方吧！']},
    {id:'06',series:'成长中的我们',question:'你最喜欢吃的东西？',mode:'open',memory:['小熊和小兔','甜甜的蛋糕，甜甜的纪念。']},
    {id:'07',series:'成长中的我们',question:'你最想去的地方？',mode:'open',memory:['蜡烛与笑脸','吹灭蜡烛之前，先把快乐定格。']},
    {id:'08',series:'成长中的我们',question:'你最期待的未来，或者未来的某一天？',mode:'open',memory:['花花角落','在五彩缤纷里，抓到几只开心的人。']},
    {id:'09',series:'成长中的我们',question:'你最喜欢的一句话？',mode:'open',memory:['秋叶留言','秋天替我们收藏了一句温柔的话。']},
    {id:'10',series:'快乐小游戏',question:'解谜游戏：选择一个小挑战，写下你的答案。',mode:'game',challenges:['什么东西越洗越脏？（提示：生活里每天都见得到）','什么门永远关不上？（提示：运动场上常见）'],memory:['山水小画','夕阳落进山水里，变成安静的一页。']},
    {id:'11',series:'快乐小游戏',question:'脑筋急转弯：选择一个小挑战，写下你的答案。',mode:'game',challenges:['一只手有 5 根手指，两只手有几根？','什么东西有脚却不会走，有嘴却不会说？'],pending:['等一张会笑的照片','答案可以慢慢想，笑容已经先到了。']},
    {id:'12',series:'快乐小游戏',question:'看图猜成语：选择一个小挑战，写下你的答案。',mode:'game',challenges:['画面里一只小鸟站在弓旁边，猜一个成语。','画面里一匹马飞快地跑过长街，猜一个成语。'],pending:['等一次恍然大悟','猜不出来也没关系，我们可以一起胡猜。']},
    {id:'13',series:'快乐小游戏',question:'诗句填空：选择一个小挑战，写下你的答案。',mode:'game',challenges:['海内存知己，________。','山重水复疑无路，________。'],pending:['等一行熟悉的诗','把少年时背过的句子，轻轻夹进今天。']},
    {id:'14',series:'快乐小游戏',question:'找规律填数字：选择一个小挑战，写下你的答案。',mode:'game',challenges:['2，4，8，16，____。','1，1，2，3，5，____。'],pending:['等下一个数字','这一页的故事，应该还有下一个数。']},
    {id:'15',series:'致未来的我们',intro:'从一起畅想未来，到各自奋斗未来；所幸我们都在成为更好的大人和更可爱的小孩。希望我们共同规划一个属于我们的未来。',question:'你想对我说的话：',mode:'open',pending:['等一封未来的信','来日方长，先给我们留一张合影的位置。']},
    {id:'16',series:'致未来的我们',question:'你希望我在这一年怎么陪伴你？',mode:'open',pending:['等一次并肩','想见面的心，不用写进日程表。']},
    {id:'17',series:'这份礼物',question:'你最喜欢哪一朵花呢？',mode:'open',pending:['等你挑一朵','其实每朵花都在偷偷等你点名。']},
    {id:'18',series:'这份礼物',question:'这份礼物可以送出去！我希望你能把它送出去！每一朵，变成 the chain of love，希望带给你们快乐和美好。你愿意把这份快乐传下去吗？',mode:'open',pending:['等爱的接力','愿这朵花经过你，再抵达另一个人的春天。']}
  ];
  const byId = new Map(DATA.map(item => [item.id, item]));
  const cover = q('#cover');
  const readingArea = q('#reading-area');
  const frame = q('#book-frame');
  const spread = q('#spread');
  let route = {type:'cover'};
  let blankPages = [];
  let drawId = '';
  let message = '';
  let flipping = false;
  let saveTimer;
  let cloud = null;
  let cloudState = null;
  let localSnapshot = null;
  let refreshPromise = null;

  function unlocked() {
    if (cloudState) return new Set(cloudState.unlocked);
    try { return new Set(JSON.parse(localStorage.getItem(UNLOCK_KEY) || '[]')); }
    catch { return new Set(); }
  }
  function saveUnlocked(ids) { localStorage.setItem(UNLOCK_KEY, JSON.stringify([...ids])); }
  function unlockOrder() {
    if (cloudState) return [...cloudState.unlocked];
    const known=unlocked();
    let order=[];
    try { order=JSON.parse(localStorage.getItem(ORDER_KEY)||'[]'); } catch {}
    if (!Array.isArray(order)) order=[];
    order=order.filter(id=>known.has(id)&&byId.has(id));
    for (const item of DATA) if (known.has(item.id)&&!order.includes(item.id)) order.push(item.id);
    return order;
  }
  function answers() {
    if (cloudState) return cloudState.answers;
    try { return JSON.parse(localStorage.getItem(ANSWER_KEY) || '{}'); }
    catch { return {}; }
  }
  function saveAnswer(id, value) {
    const all = answers();
    all[id] = value;
    localStorage.setItem(ANSWER_KEY, JSON.stringify(all));
  }
  function dbOpen() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('pages', {keyPath:'id'});
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function dbGetAll() {
    const db = await dbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('pages','readonly');
      const req = tx.objectStore('pages').getAll();
      req.onsuccess = () => resolve(req.result.sort((a,b) => a.createdAt - b.createdAt));
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  }
  async function dbPut(page) {
    const db = await dbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('pages','readwrite');
      tx.objectStore('pages').put(page);
      tx.oncomplete = () => {db.close();resolve();};
      tx.onerror = () => reject(tx.error);
    });
  }
  async function loadBlanks() {
    try {
      blankPages = await dbGetAll();
      if (!blankPages.length) {
        const old = JSON.parse(localStorage.getItem(LEGACY_BLANK_KEY) || '[]');
        for (let i=0;i<old.length;i++) {
          const item = {id:'legacy-'+i,createdAt:i,updatedAt:Date.now(),text:old[i].text || '',image:old[i].image || ''};
          await dbPut(item);
          blankPages.push(item);
        }
      }
    } catch {
      blankPages = [];
    }
  }
  function snow() {
    const root = q('.snow');
    for (let i=0;i<38;i++) {
      const flake = make('i');
      flake.style.left = (Math.random()*100)+'%';
      flake.style.animationDuration = (7+Math.random()*13)+'s';
      flake.style.animationDelay = (-Math.random()*20)+'s';
      root.appendChild(flake);
    }
  }
  function flowers() {
    const root = q('#cover-flowers');
    const colors = ['#caa27f','#d8b778','#e6c7b9','#c08a8e','#ddd0a0','#b6b9a2'];
    for (let i=0;i<18;i++) {
      const flower = make('span','dry-flower');
      flower.style.left = (i*5.15)+'%';
      flower.style.setProperty('--tilt',((i-8.5)*2.7)+'deg');
      flower.style.setProperty('--flower-color',colors[i%colors.length]);
      flower.style.height = (68 + (i%4)*7)+'%';
      root.appendChild(flower);
    }
  }
  function paper(className) {
    const outer = make('section','paper '+className);
    const inner = make('div','paper-inner');
    outer.appendChild(inner);
    outer.appendChild(make('span','scrap scrap-tape'));
    outer.appendChild(make('span','scrap scrap-stamp','MYQ · YDY'));
    outer.appendChild(make('span','scrap scrap-flower',className.includes('photo')?'❀':'❧'));
    return [outer,inner];
  }
  function line(parent, tag, cls, text) {
    const node = make(tag,cls,text);
    parent.appendChild(node);
    return node;
  }
  function action(parent, text, fn) {
    const button = make('button','paper-action',text);
    button.type='button';
    button.addEventListener('click',fn);
    parent.appendChild(button);
    return button;
  }
  function opening() {
    const [left,l] = paper('intro-paper');
    line(l,'div','eyebrow','a book only for us');
    line(l,'h1','dedication','致myq和ydy');
    line(l,'p','hand hand-note','这不是一本需要赶快读完的书，是我们闲暇时的小窝，是我们不想忘记的回忆。');
    line(l,'div','signature','myq ♡ ydy');
    action(l,'下一页 →',()=>turnTo({type:'contents'}));
    const [right,r] = paper('preface-paper');
    line(r,'div','eyebrow','序 · preface');
    line(r,'h1','','希望这本书能温柔我们的岁月。');
    line(r,'p','','我知道你很忙，所以你不要急着看完，因为这本书永远为你敞开。');
    line(r,'p','','这本书分成两个部分：一个是为你预设好的18个问题，可以解锁对应的日记；另一个是我们可以一起加入的空白内页。你可以在这里写下任何想和我分享的事、想和我说的话、想和我说的烦恼。');
    line(r,'p','','对于这个网站有任何想要添加的，都可以和我说，我会和亲爱的ai说。');
    action(r,'翻到目录 →',()=>turnTo({type:'contents'}));
    return [left,right];
  }
  function tocPage(start) {
    const [outer,inner] = paper('toc-paper');
    line(inner,'div','eyebrow',start===0?'OUR COZY HOME · MYQ & YDY':'contents, in handwriting');
    line(inner,'h1','toc-title',start===0?'目录':'已解锁：· unlocked notes');
    line(inner,'div','toc-sub',start===0?'快来抽取并解锁吧！':unlocked().size?'按发现的顺序，慢慢写满这两页。':'这里现在还未解锁哦');
    const list = make('ol','toc-lines');
    const open = unlocked();
    const order = unlockOrder();
    for (let i=start;i<start+9;i++) {
      const item=byId.get(order[i]),li=make('li');
      if (item&&open.has(item.id)) {
        line(li,'span','toc-n','✿ '+item.id);
        const a=make('a','',item.question);
        a.href='#page='+item.id;
        a.addEventListener('click',event=>{event.preventDefault();turnTo({type:'page',id:item.id});});
        li.appendChild(a);
      } else {
        line(li,'span','unwritten','······························');
      }
      list.appendChild(li);
    }
    inner.appendChild(list);
    const foot=make('div','toc-footer');
    line(foot,'span','',start===0?'已解锁':'页码 10—18');
    if (start===0) line(foot,'span','',open.size+' / 18');
    inner.appendChild(foot);
    if (start===0) {
      const envelope=make('div','draw-envelope');
      line(envelope,'p','','一朵花、一个问题、一份美好。');
      action(envelope,'✦ 抽取',drawQuestion);
      const result=line(envelope,'div','draw-result',drawId?'你抽到了：第 '+drawId+' 页。':'你抽到了：');
      if (drawId) {
        const item=byId.get(drawId);
        result.textContent='你抽到了：第 '+drawId+' 页 · '+item.question+' ';
        const a=make('a','','现在去回答 →');
        a.href='#page='+drawId;
        a.addEventListener('click',event=>{event.preventDefault();turnTo({type:'page',id:drawId});});
        result.appendChild(a);
      }
      inner.appendChild(envelope);
    } else {
      line(inner,'div','toc-invite','我们可以继续写下去 · blank pages');
      const actions=make('div','toc-actions');inner.appendChild(actions);
      action(actions,'＋ 添一页空白内页',addBlank);
      action(actions,'翻到空白内页 →',()=>turnTo({type:'blank',index:0}));
      action(actions,'↶ 合上这本书',()=>turnTo({type:'cover'}));
    }
    return outer;
  }
  function drawQuestion() {
    const open=unlocked();
    const candidates=DATA.filter(item=>!open.has(item.id)&&(!item.prerequisite||open.has(item.prerequisite)));
    if (!candidates.length) {
      drawId='';
      render();
      const result=q('.draw-result');
      if (result) result.textContent='十八页都已经写进这本书啦。';
      return;
    }
    drawId=candidates[Math.floor(Math.random()*candidates.length)].id;
    render();
  }
  function contents() { return [tocPage(0),tocPage(9)]; }
  function normalize(text) { return text.trim().replace(/\s+/g,'').toLowerCase(); }
  function questionPage(item) {
    const [outer,inner]=paper('question-paper');
    line(inner,'div','eyebrow','BOTANICAL NOTE · PRIVATE');
    line(inner,'div','series-name',item.series);
    line(inner,'div','number-stamp',item.id);
    if (item.intro) line(inner,'p','series-intro',item.intro);
    line(inner,'h2','question-text',item.question);
    const open=unlocked();
    if (item.prerequisite&&!open.has(item.prerequisite)) {
      line(inner,'p','answer-message error','请先解锁第 03 页，再回来打开这一页。');
      action(inner,'回到目录',()=>turnTo({type:'contents'}));
      return outer;
    }
    const form=make('form','answer-form');
    const saved=answers()[item.id] || {};
    if (item.mode==='date') {
      const input=make('input');
      input.type='date';input.name='answer';input.required=true;
      input.setAttribute('aria-label','选择年月日');
      input.value=saved.answer || '';
      form.appendChild(input);
    } else if (item.mode==='choice') {
      const field=make('fieldset');
      item.choices.forEach((choice,i)=>{
        const label=make('label','choice-line');
        const input=make('input');
        input.type='radio';input.name='answer';input.value=item.id==='02'?String(i+1):'abc'[i];
        input.checked=saved.answer===input.value;
        label.append(input,document.createTextNode((item.id==='02'?String(i+1):'ABC'[i])+' · '+choice));
        field.appendChild(label);
      });
      form.appendChild(field);
    } else if (item.mode==='text') {
      const input=make('input');
      input.type='text';input.name='answer';input.required=true;
      input.placeholder='写下学科名称';input.value=saved.answer || '';
      form.appendChild(input);
    } else {
      if (item.mode==='game') {
        const select=make('select');
        select.name='challenge';select.required=true;select.setAttribute('aria-label','选择小挑战');
        const empty=make('option','','请选择 A 或 B');empty.value='';
        select.appendChild(empty);
        item.challenges.forEach((challenge,i)=>{
          const option=make('option','',String.fromCharCode(65+i)+'｜'+challenge);
          option.value='ab'[i];
          select.appendChild(option);
        });
        select.value=saved.challenge || '';
        form.appendChild(select);
        item.challenges.forEach((challenge,i)=>line(form,'label','',String.fromCharCode(65+i)+'｜'+challenge));
        line(form,'p','series-intro','两个小挑战任选一个，答完就算你赢。');
      }
      const input=make('textarea');
      input.name='answer';input.required=true;
      input.placeholder=item.mode==='game'?'写下你的答案':'写下你的回答';
      input.value=saved.answer || '';
      form.appendChild(input);
    }
    const submit=make('button','paper-action',open.has(item.id)?'更新这一页':'写进日记');
    submit.type='submit';form.appendChild(submit);
    const status=line(form,'p','answer-message',message);
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      const data=new FormData(form);
      const answer=String(data.get('answer')||'').trim();
      const challenge=String(data.get('challenge')||'');
      let valid=Boolean(answer);
      if (item.mode==='date'||item.mode==='choice') valid=answer===item.answer;
      if (item.mode==='text') valid=normalize(answer)===normalize(item.answer);
      if (item.mode==='game') valid=valid&&Boolean(challenge);
      if (!valid) {
        status.textContent='这张小纸条好像没对上，再试一次。';
        status.classList.add('error');
        return;
      }
      submit.disabled=true;
      if (cloudState) {
        try {
          await cloud.saveUnlock(item.id,answer,challenge);
          await refreshCloud(true);
        } catch {
          submit.disabled=false;
          status.textContent='暂时没能存到共写手账，请检查网络后重试。';
          status.classList.add('error');
          return;
        }
      } else {
        saveAnswer(item.id,{answer,challenge});
        const open=unlocked();open.add(item.id);saveUnlocked(open);
        const order=unlockOrder();
        if (!order.includes(item.id)) order.push(item.id);
        localStorage.setItem(ORDER_KEY,JSON.stringify(order));
      }
      message=item.mode==='open'||item.mode==='game'?'好的，我会好好记笔记的 ✦':'找到了。它现在属于我们的秘密收藏。';
      render();
    });
    inner.appendChild(form);
    if (open.has(item.id)&&saved.answer) {
      line(inner,'div','unlocked-answer','写在这一页：'+saved.answer);
    }
    return outer;
  }
  function photoPage(item) {
    const [outer,inner]=paper('photo-paper');
    const open=unlocked().has(item.id);
    line(inner,'div','photo-top',open?'No. '+item.id+' · our memory':'No. '+item.id+' · pressed flower');
    if (!open) {
      const figure=make('figure','polaroid flower-photo');
      const img=make('img');img.src=BASE+'flower'+item.id+'.jpg';img.alt='第 '+item.id+' 朵手工花';
      img.loading='eager';
      figure.appendChild(img);
      line(figure,'figcaption','','flower no. '+item.id+' · a little handmade bloom');
      inner.appendChild(figure);
      line(inner,'p','placeholder-note','回答左页之后，这朵花会把秘密交给你。');
    } else if (item.memory) {
      line(inner,'h2','',item.memory[0]);
      const figure=make('figure','polaroid');
      const img=make('img');
      img.src=BASE+item.id+'.jpg';img.alt=item.memory[0];
      img.loading='eager';
      figure.appendChild(img);
      inner.appendChild(figure);
      line(inner,'p','photo-caption',item.memory[1]);
      line(inner,'p','save-hint','Keepsake · 这页先夹一片小小的记忆，之后还可以继续添上文字、照片或声音。');
    } else {
      line(inner,'h2','',item.pending?.[0] || '这一页，等我们继续写');
      line(inner,'p','placeholder-note','我们的照片还在路上。先把它的位置留在这里。');
      line(inner,'p','photo-caption',item.pending?.[1] || '下一次见面，再把这一页贴满。');
    }
    return outer;
  }
  function questionSpread(id) {
    const item=byId.get(id);
    return item?[questionPage(item),photoPage(item)]:contents();
  }
  function blankSpread(index) {
    const page=blankPages[index];
    const [left,l]=paper('blank-paper');
    const [right,r]=paper('blank-paper');
    line(l,'div','eyebrow','我们可以继续写下去 · blank pages');
    line(l,'h2','',page?'空白内页 · '+String(index+1).padStart(2,'0'):'给以后的我们');
    line(l,'p','','写烦恼、写琐事、贴一张照片，快来丰富我们的手账吧！');
    if (!page) {
      action(l,'＋ 添一页空白内页',addBlank);
      line(r,'h2','','还没写下的故事');
      line(r,'p','','这里为下一页留了位置。');
      backupControls(r);
      return [left,right];
    }
    const textarea=make('textarea');
    textarea.placeholder='写一点今天想分享的事……';
    textarea.value=page.text || '';
    textarea.setAttribute('aria-label','空白内页文字');
    if (cloudState && page.createdBy !== cloud.user?.id) {
      textarea.readOnly=true;
      textarea.setAttribute('aria-label','朋友写的内页，仅供阅读');
    }
    textarea.addEventListener('input',()=>{
      page.text=textarea.value;page.updatedAt=Date.now();
      clearTimeout(saveTimer);
      saveTimer=setTimeout(()=>(cloudState?cloud.savePage(page):dbPut(page)).catch(showSaveError),450);
    });
    l.appendChild(textarea);
    line(l,'p','save-hint',cloudState?'这页保存在两人共用的手账中。':'这页保存在当前浏览器；换设备请先导出备份。');
    const actions=make('div','blank-actions');l.appendChild(actions);
    action(actions,'＋ 再添一页',addBlank);
    const imageBox=make('div','blank-photo');
    if (page.image) {
      const img=make('img');img.src=page.image;img.alt='夹在手账中的照片';imageBox.appendChild(img);
    } else line(imageBox,'p','placeholder-note','留一格，给我们的照片。');
    r.appendChild(imageBox);
    const file=make('input');file.type='file';file.accept='image/*';file.setAttribute('aria-label','上传一张图片');
    if (cloudState && page.createdBy !== cloud.user?.id) file.hidden=true;
    file.addEventListener('change',async()=>{
      const selected=file.files?.[0];if (!selected) return;
      try {
        page.image=await shrinkImage(selected);
        page.updatedAt=Date.now();
        await (cloudState?cloud.savePage(page):dbPut(page));
        render();
      } catch { showSaveError(); }
    });
    r.appendChild(file);
    backupControls(r);
    return [left,right];
  }
  function showSaveError() { alert('这一页暂时没能保存。请导出备份，或换一张较小的照片再试。'); }
  function shrinkImage(file) {
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onerror=()=>reject(reader.error);
      reader.onload=()=>{
        const img=new Image();
        img.onerror=reject;
        img.onload=()=>{
          const scale=Math.min(1,1600/Math.max(img.width,img.height));
          const canvas=document.createElement('canvas');
          canvas.width=Math.round(img.width*scale);
          canvas.height=Math.round(img.height*scale);
          const context=canvas.getContext('2d');
          context.fillStyle='#fff9ea';
          context.fillRect(0,0,canvas.width,canvas.height);
          context.drawImage(img,0,0,canvas.width,canvas.height);
          resolve(canvas.toDataURL('image/jpeg',.78));
        };
        img.src=reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  function backupControls(parent) {
    const row=make('div','blank-actions');parent.appendChild(row);
    if (cloudState && localSnapshot && (localSnapshot.pages.length || localSnapshot.unlocked.length)) {
      action(row,'导入本机旧内容',async()=>{
        try {
          await importToCloud(localSnapshot);
          localSnapshot=null;
          await refreshCloud(true);
        } catch { alert('旧内容尚未全部导入，请检查网络后重试。'); }
      });
    }
    action(row,'导出手账备份',async()=>{
      try {
        const pages=cloudState?await cloud.exportPages(blankPages):blankPages;
        const backup={version:2,exportedAt:new Date().toISOString(),pages,unlocked:[...unlocked()],unlockOrder:unlockOrder(),answers:answers()};
        const blob=new Blob([JSON.stringify(backup)],{type:'application/json'});
        const url=URL.createObjectURL(blob);
        const a=make('a');a.href=url;a.download='ForMYq-手账备份.json';
        document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      } catch { showSaveError(); }
    });
    const input=make('input');input.type='file';input.accept='application/json,.json';input.setAttribute('aria-label','导入手账备份');
    input.addEventListener('change',async()=>{
      const file=input.files?.[0];if (!file) return;
      try {
        const backup=JSON.parse(await file.text());
        if (!Array.isArray(backup.pages)) throw new Error('invalid backup');
        if (cloudState) {
          await importToCloud(backup);
          await refreshCloud(true);
          turnTo({type:'blank',index:0});
          return;
        }
        const existing=new Map(blankPages.map(page=>[page.id,page]));
        for (const candidate of backup.pages) {
          if (!candidate||typeof candidate.id!=='string'||typeof candidate.text!=='string') continue;
          const old=existing.get(candidate.id);
          if (!old||Number(candidate.updatedAt)>Number(old.updatedAt)) {
            const item={id:candidate.id,createdAt:Number(candidate.createdAt)||Date.now(),updatedAt:Number(candidate.updatedAt)||Date.now(),text:candidate.text,image:typeof candidate.image==='string'?candidate.image:''};
            await dbPut(item);existing.set(item.id,item);
          }
        }
        blankPages=[...existing.values()].sort((a,b)=>a.createdAt-b.createdAt);
        if (Array.isArray(backup.unlocked)) {
          const merged=unlocked();
          backup.unlocked.filter(id=>byId.has(id)).forEach(id=>merged.add(id));
          saveUnlocked(merged);
          if (Array.isArray(backup.unlockOrder)) {
            const order=[...new Set([...unlockOrder(),...backup.unlockOrder.filter(id=>merged.has(id)&&byId.has(id))])];
            localStorage.setItem(ORDER_KEY,JSON.stringify(order));
          }
        }
        if (backup.answers&&typeof backup.answers==='object') {
          localStorage.setItem(ANSWER_KEY,JSON.stringify({...answers(),...backup.answers}));
        }
        turnTo({type:'blank',index:0});
      } catch { alert('这份备份暂时无法导入，请检查文件。'); }
    });
    row.appendChild(input);
  }
  async function importToCloud(backup) {
    const existing=new Map(blankPages.map(page=>[page.id,page]));
    for (const candidate of backup.pages || []) {
      if (!candidate||typeof candidate.id!=='string'||typeof candidate.text!=='string') continue;
      const old=existing.get(candidate.id);
      if (old && (old.createdBy!==cloud.user.id || Number(candidate.updatedAt)<=old.updatedAt)) continue;
      const page={
        id:candidate.id,createdAt:Number(candidate.createdAt)||Date.now(),
        updatedAt:Number(candidate.updatedAt)||Date.now(),text:candidate.text,
        image:typeof candidate.image==='string'?candidate.image:'',
        imagePath:old?.imagePath||'',createdBy:cloud.user.id,remote:!!old
      };
      await cloud.savePage(page);
      existing.set(page.id,page);
    }
    const open=unlocked();
    const order=Array.isArray(backup.unlockOrder)?backup.unlockOrder:backup.unlocked;
    if (Array.isArray(order)) for (const id of order) {
      if (!byId.has(id)||open.has(id)) continue;
      const saved=backup.answers?.[id]||{};
      await cloud.saveUnlock(id,String(saved.answer||''),String(saved.challenge||''));
      open.add(id);
    }
  }
  async function addBlank() {
    const page={id:'page-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),createdAt:Date.now(),updatedAt:Date.now(),text:'',image:''};
    try {
      await (cloudState?cloud.savePage(page):dbPut(page));
      blankPages.push(page);
      turnTo({type:'blank',index:blankPages.length-1});
    } catch { showSaveError(); }
  }
  function render() {
    if (route.type==='cover') {
      cover.hidden=false;readingArea.hidden=true;
      syncHash();return;
    }
    cover.hidden=true;readingArea.hidden=false;
    frame.classList.remove('zoom-left','zoom-right');
    q('#zoom-reset').hidden=true;
    let pages;
    if (route.type==='opening') pages=opening();
    else if (route.type==='contents') pages=contents();
    else if (route.type==='page') pages=questionSpread(route.id);
    else pages=blankSpread(Math.max(0,Math.min(route.index||0,blankPages.length-1)));
    spread.replaceChildren(...pages);
    q('#nav-prev').disabled=false;
    q('#nav-next').disabled=false;
    q('#nav-next').textContent='下一页 →';
    if (route.type==='contents') q('#nav-next').textContent='空白内页 →';
    if (route.type==='page') q('#nav-next').textContent='回到目录 →';
    if (route.type==='blank'&&blankPages.length&&route.index>=blankPages.length-1) q('#nav-next').disabled=true;
    syncHash();
  }
  function syncHash() {
    const hash=route.type==='cover'?'':route.type==='page'?'#page='+route.id:route.type==='blank'?'#blank='+String(route.index||0):'#'+route.type;
    if (location.hash!==hash) history.replaceState(null,'',location.pathname+location.search+hash);
  }
  function parseHash() {
    const hash=decodeURIComponent(location.hash.slice(1));
    if (hash==='contents') return {type:'contents'};
    if (hash==='opening') return {type:'opening'};
    if (hash.startsWith('page=')&&byId.has(hash.slice(5))) return {type:'page',id:hash.slice(5)};
    if (hash.startsWith('blank=')) return {type:'blank',index:Math.max(0,Number(hash.slice(6))||0)};
    return {type:'cover'};
  }
  function turnTo(next) {
    if (flipping) return;
    message='';
    if (route.type==='cover'||next.type==='cover'||matchMedia('(prefers-reduced-motion: reduce)').matches) {
      route=next;render();return;
    }
    flipping=true;frame.classList.add('is-flipping');
    setTimeout(()=>{route=next;render();},300);
    setTimeout(()=>{frame.classList.remove('is-flipping');flipping=false;},640);
  }
  function prev() {
    if (route.type==='opening') turnTo({type:'cover'});
    else if (route.type==='contents'||route.type==='page') turnTo({type:route.type==='contents'?'opening':'contents'});
    else if (route.type==='blank') turnTo(route.index>0?{type:'blank',index:route.index-1}:{type:'contents'});
  }
  function next() {
    if (route.type==='opening') turnTo({type:'contents'});
    else if (route.type==='contents') turnTo({type:'blank',index:0});
    else if (route.type==='page') turnTo({type:'contents'});
    else if (route.type==='blank'&&route.index<blankPages.length-1) turnTo({type:'blank',index:route.index+1});
  }
  function zoom(side) {
    frame.classList.remove('zoom-left','zoom-right');
    if (side) frame.classList.add('zoom-'+side);
    q('#zoom-reset').hidden=!side;
  }
  cover.addEventListener('click',()=>turnTo({type:'opening'}));
  q('#nav-prev').addEventListener('click',prev);
  q('#nav-next').addEventListener('click',next);
  q('#nav-contents').addEventListener('click',()=>turnTo({type:'contents'}));
  q('#zoom-left').addEventListener('click',()=>zoom('left'));
  q('#zoom-right').addEventListener('click',()=>zoom('right'));
  q('#zoom-reset').addEventListener('click',()=>zoom(''));
  document.addEventListener('keydown',event=>{
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')) return;
    if (event.key==='ArrowLeft') prev();
    if (event.key==='ArrowRight') next();
    if (event.key==='Escape') zoom('');
  });
  let touchX=0,touchY=0;
  readingArea.addEventListener('touchstart',event=>{touchX=event.touches[0].clientX;touchY=event.touches[0].clientY;},{passive:true});
  readingArea.addEventListener('touchend',event=>{
    if (/INPUT|TEXTAREA|SELECT/.test(event.target?.tagName||'')) return;
    const dx=event.changedTouches[0].clientX-touchX,dy=event.changedTouches[0].clientY-touchY;
    if (Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.4) dx<0?next():prev();
  },{passive:true});
  window.addEventListener('hashchange',()=>{const incoming=parseHash();if (JSON.stringify(incoming)!==JSON.stringify(route)){route=incoming;render();}});
  function authPanel(state,problem='') {
    let panel=q('#cloud-auth');
    if (!panel) { panel=make('div','cloud-auth');panel.id='cloud-auth';document.body.appendChild(panel); }
    panel.replaceChildren();
    panel.hidden=!!state.member && !problem;
    if (panel.hidden) return;
    const card=make('div','cloud-auth-card');panel.appendChild(card);
    line(card,'div','eyebrow','FOR MYQ · OUR SHARED DIARY');
    line(card,'h2','hand','一起把这本书写下去');
    if (problem) line(card,'p','',problem);
    if (!cloud) return;
    if (problem) { action(card,'重试连接',()=>syncCloudSession());return; }
    if (!state.user) {
      line(card,'p','','用你的邮箱收一封登录信，进入我们共用的日记。');
      const form=make('form');card.appendChild(form);
      const email=make('input');email.type='email';email.required=true;
      email.placeholder='你的邮箱';email.setAttribute('aria-label','登录邮箱');form.appendChild(email);
      const submit=make('button','paper-action','发送登录链接');submit.type='submit';form.appendChild(submit);
      const feedback=line(card,'p','cloud-auth-feedback','');
      form.addEventListener('submit',async event=>{
        event.preventDefault();submit.disabled=true;
        try { await cloud.sendMagicLink(email.value.trim());feedback.textContent='登录链接已发送，请到邮箱里打开。'; }
        catch { feedback.textContent='暂时没能发送，请核对邮箱后重试。'; }
        finally { submit.disabled=false; }
      });
    } else {
      line(card,'p','','这个账号还没有加入两人共写名单。请由日记创建者添加后再检查。');
      action(card,'重新检查',()=>syncCloudSession());
      action(card,'换一个邮箱',async()=>{await cloud.signOut();await syncCloudSession();});
    }
  }
  async function refreshCloud(renderIfChanged=false) {
    if (!cloudState) return;
    if (refreshPromise) await refreshPromise;
    const current=cloudState;
    refreshPromise=cloud.load();
    try {
      const next=await refreshPromise;
      const signature=state=>JSON.stringify({u:state.unlocked,p:state.pages.map(page=>[page.id,page.updatedAt])});
      const changed=signature(next)!==signature(current);
      cloudState=next;blankPages=next.pages;
      if (renderIfChanged || changed) render();
    } finally { refreshPromise=null; }
  }
  async function syncCloudSession() {
    let state={user:null,member:false};
    try {
      state=await cloud.identity();
      if (state.member) {
        cloudState=await cloud.load();blankPages=cloudState.pages;
      } else {
        cloudState=null;blankPages=localSnapshot.pages.map(page=>({...page}));
      }
      render();authPanel(state);
    } catch {
      render();authPanel(state,'云端暂时无法连接，请稍后再试。');
    }
  }
  async function start() {
    snow();flowers();await loadBlanks();
    localSnapshot={pages:blankPages.map(page=>({...page})),unlocked:[...unlocked()],unlockOrder:unlockOrder(),answers:answers()};
    route=parseHash();
    cloud=window.ForMYqCloud || null;
    if (cloud) {
      cloud.onAuthChange(()=>syncCloudSession());
      await syncCloudSession();
      setInterval(()=>{
        if (!cloudState || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')) return;
        refreshCloud().catch(()=>{});
      },30000);
      window.addEventListener('focus',()=>{if(cloudState) refreshCloud().catch(()=>{});});
    } else {
      render();
      if (window.FORMYQ_CLOUD_CONFIG?.url) authPanel({user:null,member:false},'云端组件没有载入，请检查网络后刷新。');
    }
  }
  start();
})();
