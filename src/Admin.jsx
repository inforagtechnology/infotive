import {useState} from 'react';
import {api,useFetch} from './api.js';
import './blog.css';
export default function Admin(){
  const [token,setToken]=useState(sessionStorage.getItem('token')),[edit,setEdit]=useState(null),[msg,setMsg]=useState('');
  const {data,reload}=useFetch('/posts');
  const attempt=fn=>async e=>{e.preventDefault();setMsg('');try{await fn(e.target)}catch(x){setMsg(x.message)}};
  const login=attempt(async f=>{const r=await api('/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});sessionStorage.setItem('token',r.token);setToken(r.token);});
  const save=attempt(async f=>{await api('/posts'+(edit?'/'+edit._id:''),{method:edit?'PUT':'POST',body:new FormData(f)});f.reset();setEdit(null);setMsg('Saved');reload();});
  if(!token)return <main className="blog"><h1>Admin login</h1><form onSubmit={login}><input name="user" placeholder="Username" required/><input name="password" type="password" placeholder="Password" required/><button>Log in</button></form><p>{msg}</p></main>;
  return <main className="blog"><h1>{edit?'Edit post':'New post'}</h1>
    <button onClick={()=>{sessionStorage.removeItem('token');setToken(null)}}>Log out</button>
    <form key={edit?._id||'new'} onSubmit={save}>
      <input name="title" placeholder="Title" defaultValue={edit?.title} required/>
      <textarea name="content" rows="12" placeholder="Content" defaultValue={edit?.content} required/>
      <input name="image" type="file" accept="image/jpeg,image/png,image/webp"/>
      <button>{edit?'Update':'Publish'}</button>{edit&&<button type="button" onClick={()=>setEdit(null)}>Cancel</button>}
    </form><p>{msg}</p>
    {data?.map(p=><p key={p._id}>{p.title} <button onClick={()=>setEdit(p)}>Edit</button> <button onClick={async e=>{if(confirm('Delete this post?'))await attempt(async()=>{await api('/posts/'+p._id,{method:'DELETE'});reload()})(e)}}>Delete</button></p>)}
  </main>;
}
