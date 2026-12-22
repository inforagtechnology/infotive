import { Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import routes from './routes.js';
import Footer from './components/Footer.jsx';
import { Blog, Post } from './Blog.jsx';
import Admin from './Admin.jsx';
import { initWebVitals, trackPageView } from './analytics.js';

function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#080d10',
        color: '#fff',
        fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
        textAlign: 'center',
        padding: 24,
      }}
    >
      <p style={{ color: '#ff7a00', letterSpacing: 2, textTransform: 'uppercase', fontSize: 12, fontWeight: 600 }}>404</p>
      <h1 style={{ fontSize: 42, margin: '8px 0 14px', fontWeight: 500 }}>Page not found</h1>
      <Link
        to="/"
        style={{
          padding: '12px 22px',
          borderRadius: 12,
          background: '#ff7a00',
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 600,
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}

function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    initWebVitals();
  }, []);

  return (
    <Suspense fallback={null}>
      <Routes>
        {routes.map(([path, Page]) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <Page key={path} />
                <Footer />
              </>
            }
          />
        ))}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Post />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
