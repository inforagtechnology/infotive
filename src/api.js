import {useEffect,useState} from 'react';
export async function api(url,options={}){
  const token=sessionStorage.getItem('token');
  const res=await fetch('/api'+url,{...options,headers:{...options.headers,...(token&&{Authorization:'Bearer '+token})}});
  const data=await res.json().catch(()=>({}));
  if(!res.ok)throw new Error(data.error||'Request failed');
  return data;
}
// One hook for every GET: {data, error, loading, reload}
export function useFetch(url){
  const [state,set]=useState({loading:true}),[n,setN]=useState(0);
  useEffect(()=>{let on=true;api(url).then(data=>on&&set({data})).catch(e=>on&&set({error:e.message}));return()=>{on=false};},[url,n]);
  return {...state,reload:()=>setN(n+1)};
}
