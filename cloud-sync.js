(() => {
  'use strict';
  const config = window.FORMYQ_CLOUD_CONFIG;
  if (!config?.url || !config?.publishableKey) return;
  const factory = window.supabase?.createClient;
  if (!factory) throw new Error('Supabase library did not load');
  const client = factory(config.url, config.publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  const bucket = 'diary-uploads';
  const fail = result => {
    if (result.error) throw result.error;
    return result.data;
  };
  const imageBlob = dataUrl => {
    const [header, body] = dataUrl.split(',');
    const mime = header.match(/^data:([^;]+);base64$/)?.[1] || 'image/jpeg';
    const binary = atob(body);
    const bytes = new Uint8Array(binary.length);
    for (let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
    return new Blob([bytes], {type:mime});
  };
  const dataUrl = blob => new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
  let user = null;

  async function identity() {
    const {data,error} = await client.auth.getUser();
    if (error && !/session missing/i.test(error.message)) throw error;
    user = data?.user || null;
    if (!user) return {user:null,member:false};
    const member = fail(await client.from('diary_members')
      .select('user_id').eq('user_id',user.id).maybeSingle());
    return {user,member:!!member};
  }

  async function sendMagicLink(email) {
    const redirect = location.origin + '/ForMYq/';
    fail(await client.auth.signInWithOtp({email,options:{emailRedirectTo:redirect}}));
  }

  async function load() {
    if (!user) throw new Error('请先登录。');
    const [unlocks,rows] = await Promise.all([
      client.from('diary_unlocks').select('page_id,answer,challenge,unlocked_at').order('unlocked_at'),
      client.from('diary_pages').select('id,body,image_path,created_at,updated_at,created_by').order('created_at')
    ]);
    const open = fail(unlocks);
    const pages = await Promise.all(fail(rows).map(async row => {
      let image='';
      if (row.image_path) {
        const signed = await client.storage.from(bucket).createSignedUrl(row.image_path,3600);
        image=fail(signed).signedUrl;
      }
      return {
        id:row.id,text:row.body,image,imagePath:row.image_path,
        createdAt:Number(row.created_at),updatedAt:Number(row.updated_at),
        createdBy:row.created_by,remote:true
      };
    }));
    const answerMap={};
    for (const row of open) answerMap[row.page_id]={answer:row.answer,challenge:row.challenge};
    return {unlocked:open.map(row=>row.page_id),answers:answerMap,pages};
  }

  async function saveUnlock(id,answer,challenge='') {
    if (!user) throw new Error('请先登录。');
    const existing = fail(await client.from('diary_unlocks').select('page_id')
      .eq('page_id',id).maybeSingle());
    if (existing) {
      fail(await client.from('diary_unlocks').update({answer,challenge})
        .eq('page_id',id).select('page_id').single());
    } else {
      fail(await client.from('diary_unlocks').insert({page_id:id,answer,challenge,unlocked_by:user.id})
        .select('page_id').single());
    }
  }

  async function savePage(page) {
    if (!user) throw new Error('请先登录。');
    if (page.createdBy && page.createdBy !== user.id) throw new Error('这页由另一位作者填写。');
    let imagePath=page.imagePath || '';
    if (page.image?.startsWith('data:')) {
      imagePath=user.id+'/'+page.id+'.jpg';
      fail(await client.storage.from(bucket).upload(imagePath,imageBlob(page.image),{
        contentType:'image/jpeg',upsert:true,cacheControl:'0'
      }));
    }
    const row={
      id:page.id,created_by:page.createdBy || user.id,
      created_at:page.createdAt,updated_at:page.updatedAt,
      body:page.text || '',image_path:imagePath
    };
    if (page.remote) {
      fail(await client.from('diary_pages').update(row).eq('id',page.id)
        .select('id').single());
    } else {
      fail(await client.from('diary_pages').insert(row).select('id').single());
    }
    page.createdBy=row.created_by;page.imagePath=imagePath;page.remote=true;
    if (imagePath) {
      const signed=await client.storage.from(bucket).createSignedUrl(imagePath,3600);
      page.image=fail(signed).signedUrl;
    }
    return page;
  }

  async function exportPages(pages) {
    return Promise.all(pages.map(async page => {
      if (!page.imagePath) return {...page};
      const blob=fail(await client.storage.from(bucket).download(page.imagePath));
      return {...page,image:await dataUrl(blob)};
    }));
  }

  function onAuthChange(callback) {
    const {data}=client.auth.onAuthStateChange(() => setTimeout(callback,0));
    return () => data.subscription.unsubscribe();
  }

  window.ForMYqCloud={identity,sendMagicLink,load,saveUnlock,savePage,exportPages,
    onAuthChange,signOut:()=>client.auth.signOut(),get user(){return user;}};
})();
