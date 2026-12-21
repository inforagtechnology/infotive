import {Suspense,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom';
import routes from './routes.js';
import Footer from './components/Footer.jsx';
import {Blog,Post} from './Blog.jsx';
import Admin from './Admin.jsx';
function App(){
  const {pathname}=useLocation();
  useEffect(()=>window.scrollTo(0,0),[pathname]);
  return <Suspense fallback={null}>
    <Routes>
      {routes.map(([path,Page])=><Route key={path} path={path} element={<><Page key={path}/><Footer/></>}/>)}
      <Route path="/blog" element={<Blog/>}/>
      <Route path="/blog/:slug" element={<Post/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="*" element={<h1>Page not found</h1>}/>
    </Routes>
  </Suspense>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
