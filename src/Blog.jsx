import {Link,useParams} from 'react-router-dom';
import {useFetch} from './api.js';
import './blog.css';
export function Blog(){
  const {data,error,loading}=useFetch('/posts');
  return <main className="blog"><Link to="/">Home</Link><h1>Blog</h1>
    {loading&&<p>Loading…</p>}{error&&<p>{error}</p>}{data?.length===0&&<p>No posts yet.</p>}
    {data?.map(p=><article key={p._id}>{p.image&&<img src={p.image} alt=""/>}<h2><Link to={'/blog/'+p.slug}>{p.title}</Link></h2></article>)}
  </main>;
}
export function Post(){
  const {data,error}=useFetch('/posts/'+useParams().slug);
  return <main className="blog"><Link to="/blog">All posts</Link>{error&&<p>{error}</p>}
    {data&&<><h1>{data.title}</h1>{data.image&&<img src={data.image} alt=""/>}<p className="body">{data.content}</p></>}
  </main>;
}
