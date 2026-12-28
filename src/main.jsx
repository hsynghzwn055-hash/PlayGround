import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Home, Users, Plus, MessageCircle, User, Heart, Bookmark, Share2, Search, Bell, ChevronDown, Camera, Upload, Check, X, Music2, Volume2, VolumeX} from 'lucide-react';
import './style.css';

const pics=[
 ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85','مسارات هادئة','نعم الحياة أقصر مما نتخيل 🤍'],
 ['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=85','بين النجوم','خلو الرحلة أكثر من مجرد وجهة'],
 ['https://images.unsplash.com/photo-1496440737103-cd596325d314?w=900&q=85','لحظاتنا','الروح تعرف طريقها دائماً ✨'],
 ['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85','عالم آخر','خروج صغير من ضوضاء الأسبوع'],
 ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=85','شاطئ الغروب','أحتاج هذه الأجواء كل يوم']
];

function App(){
 const [posts,setPosts]=useState(()=>pics.map((p,i)=>({id:i,src:p[0],name:p[1],caption:p[2],likes:120+i*37,liked:false,saved:false,following:i%2===0,comments:[]})));
 const [tab,setTab]=useState('for'); const [page,setPage]=useState('home'); const [index,setIndex]=useState(0); const [muted,setMuted]=useState(true); const [modal,setModal]=useState(null); const [toast,setToast]=useState('');
 const inputRef=useRef();
 const post=posts[index]||posts[0];
 function notify(t){setToast(t);setTimeout(()=>setToast(''),2200)}
 function toggle(key){setPosts(v=>v.map((p,i)=>i===index?({...p,[key]:!p[key],likes:p.likes+(key==='liked'?(p.liked?-1:1):0)}):p))}
 function create(e){const file=e.target.files[0];if(!file)return;const src=URL.createObjectURL(file);setPosts(v=>[{id:Date.now(),src,name:'حسابك',caption:'مشاركة جديدة ✨',likes:0,liked:false,saved:false,following:false,comments:[]},...v]);setIndex(0);setModal(null);notify('تم نشر المشاركة')}
 function goPage(p){setPage(p);setModal(null)}
 return <div className="app">
  <aside className="side">
   <div className="brand"><b>تِك</b><b>تك</b></div>
   <nav>
    <button className={page==='home'?'active':''} onClick={()=>goPage('home')}><Home/> <span>الرئيسية</span></button>
    <button onClick={()=>notify('استكشف الفيديوهات الجديدة')}><Users/> <span>استكشف</span></button>
    <button onClick={()=>goPage('friends')}><Heart/> <span>متابَعون</span></button>
   </nav>
   <div className="sidebar-create"><button onClick={()=>setModal('create')}><Plus/> إنشاء</button></div>
   <div className="login-card"><h3>سجّل الدخول لتتفاعل</h3><p>تابع المبدعين، أعجب بمقاطعهم وشاهد التعليقات.</p><button onClick={()=>setModal('login')}>تسجيل الدخول</button></div>
  </aside>
  {page==='home'?<main className="feed" dir="rtl">
   <header className="top"><div className="tabs"><button className={tab==='for'?'on':''} onClick={()=>setTab('for')}>لك</button><button className={tab==='following'?'on':''} onClick={()=>setTab('following')}>المتابعون</button></div></header>
   <section className="stage">
    <article className="card">
     <img src={post.src} alt="" draggable="false"/>
     <div className="shade"/><button className="sound" onClick={()=>setMuted(!muted)}>{muted?<VolumeX/>:<Volume2/>}</button>
     <div className="info"><div className="author"><b>@{post.name}</b><button onClick={()=>toggle('following')}>{post.following?<><Check/> متابع</>: 'متابعة'}</button></div><p>{post.caption}</p><small><Music2/> الصوت الأصلي · @{post.name}</small></div>
     <div className="actions">
      <div><button className={'round '+(post.liked?'liked':'')} onClick={()=>toggle('liked')}><Heart fill={post.liked?'currentColor':'none'}/></button><b>{post.likes>=1000?(post.likes/1000).toFixed(1)+'k':post.likes}</b></div>
      <div><button className="round" onClick={()=>setModal('comments')}><MessageCircle/></button><b>{post.comments.length}</b></div>
      <div><button className="round" onClick={()=>toggle('saved')}><Bookmark fill={post.saved?'white':'none'}/></button><b>حفظ</b></div>
      <div><button className="round" onClick={()=>{navigator.clipboard?.writeText(location.href);notify('تم نسخ الرابط')}}><Share2/></button><b>مشاركة</b></div>
    </div>
    </article>
   </section>
  </main>:<main className="page-main" dir="rtl"><h1>{page==='friends'?'المتابَعون':'الملف الشخصي'}</h1>{posts.filter(p=>page==='friends'?p.following:true).map(p=><div className="mini" key={p.id}><img src={p.src}/><div><b>@{p.name}</b><p>{p.caption}</p></div></div>)}</main>}
  {modal&&<div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&setModal(null)}><div className="modal" dir="rtl"><button className="close" onClick={()=>setModal(null)}><X/></button>
   {modal==='create'&&<><h2>إنشاء مشاركة</h2><div className="upload"><Camera/><p>ارفع صورة أو فيديو</p><button onClick={()=>inputRef.current.click()}>اختيار ملف</button><input ref={inputRef} type="file" accept="image/*,video/*" onChange={create} hidden/></div></>}
   {modal==='login'&&<><h2>تسجيل الدخول</h2><input placeholder="البريد الإلكتروني"/><input type="password" placeholder="كلمة المرور"/><button className="primary" onClick={()=>{setModal(null);notify('تم تسجيل الدخول تجريبياً')}}>متابعة</button></>}
   {modal==='comments'&&<><h2>التعليقات</h2><div className="comments">{post.comments.length?post.comments.map((c,i)=><p key={i}>@زائر: {c}</p>):<p className="empty">كن أول من يعلّق</p>}</div><CommentForm onAdd={c=>setPosts(v=>v.map((p,i)=>i===index?{...p,comments:[...p.comments,c]}:p))}/></>}
  </div></div>}
  <div className="mobile-nav"><button className={page==='home'?'active':''} onClick={()=>goPage('home')}><Home/><span>الرئيسية</span></button><button onClick={()=>notify('استكشف')}><Search/><span>اكتشف</span></button><button className="plus" onClick={()=>setModal('create')}><Plus/></button><button onClick={()=>goPage('friends')}><MessageCircle/><span>المتابَعون</span></button><button onClick={()=>goPage('profile')}><User/><span>أنا</span></button></div>
  {toast&&<div className="toast">{toast}</div>}
 </div>
}
function CommentForm({onAdd}){const [v,setV]=useState('');return <form className="comment-form" onSubmit={e=>{e.preventDefault();if(v.trim()){onAdd(v.trim());setV('')}}}><input value={v} onChange={e=>setV(e.target.value)} placeholder="أضف تعليقاً…"/><button>نشر</button></form>}
createRoot(document.getElementById('root')).render(<App/>);
