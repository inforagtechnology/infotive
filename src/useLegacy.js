import { useEffect } from 'react';

export const run = (e, code) => new Function('event', code).call(e.currentTarget, e.nativeEvent);

const loadedScripts = {};
const scriptCache = {};

const loadExternalScript = (src) =>
  (loadedScripts[src] ??= new Promise((done) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = s.onerror = done;
    document.body.appendChild(s);
  }));

const fetchLocalScript = (src) =>
  (scriptCache[src] ??= fetch(src).then((r) => (r.ok ? r.text() : '')));

function hasStylesheet(href) {
  const abs = new URL(href, window.location.origin).href;
  return Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
    (l) => l.href === abs || l.getAttribute('href') === href
  );
}

// Applies a page's CSS (deduplicated against index.html) and runs its scripts concurrently.
export default function useLegacy({ title, css = [], js = [] }) {
  useEffect(() => {
    let alive = true;
    const undo = [];
    document.title = title;

    const addedLinks = [];
    for (const href of css) {
      if (hasStylesheet(href)) continue;
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = href;
      document.head.appendChild(l);
      addedLinks.push(l);
    }

    (async () => {
      // Kick off all script downloads in parallel instead of serializing CDN waits
      const tasks = js.map((s) => {
        if (s.code !== undefined) return Promise.resolve(s.code);
        if (s.src?.startsWith('http')) return loadExternalScript(s.src).then(() => null);
        return fetchLocalScript(s.src);
      });

      const resolved = await Promise.all(tasks);
      if (!alive) return;

      const ready = [];
      for (let i = 0; i < js.length; i++) {
        const s = js[i];
        const code = resolved[i];
        if (!code) continue;

        const originals = [window, document].map((t) => {
          const add = t.addEventListener;
          t.addEventListener = (type, fn, o) => {
            if (type === 'DOMContentLoaded' || type === 'load') return void ready.push([fn, type]);
            add.call(t, type, fn, o);
            undo.push(() => t.removeEventListener(type, fn, o));
          };
          return [t, add];
        });

        const expose = [...code.matchAll(/^(?:async )?function (\w+)/gm)]
          .map((m) => `window.${m[1]}=${m[1]};`)
          .join('');
        if (s.src) {
          Object.defineProperty(document, 'currentScript', {
            configurable: true,
            get: () => ({ src: new URL(s.src, location.origin).href }),
          });
        }
        try {
          new Function(`${code}\n${expose}`)();
        } catch (e) {
          console.warn(s.src, e);
        } finally {
          delete document.currentScript;
          originals.forEach(([t, add]) => {
            t.addEventListener = add;
          });
        }
      }

      ready.forEach(([fn, type]) => {
        try {
          fn(new Event(type));
        } catch (e) {
          console.warn(e);
        }
      });
    })();

    return () => {
      alive = false;
      undo.forEach((f) => f());
      addedLinks.forEach((l) => l.remove());
      window.ScrollTrigger?.getAll().forEach((t) => t.kill());
    };
  }, []);
}
