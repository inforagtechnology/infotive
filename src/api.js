import { useEffect, useState, useCallback } from 'react';

export function getToken() {
  try {
    return sessionStorage.getItem('token') || '';
  } catch {
    return '';
  }
}

export function setToken(token) {
  try {
    if (token) sessionStorage.setItem('token', token);
    else sessionStorage.removeItem('token');
  } catch {
    /* ignore storage restrictions */
  }
}

export async function api(url, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };
  if (token && !headers.Authorization) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${url}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export function useFetch(url, { skip = false } = {}) {
  const [state, setState] = useState({ data: undefined, error: undefined, loading: !skip });
  const [tick, setTick] = useState(0);

  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (skip || !url) {
      setState({ data: undefined, error: undefined, loading: false });
      return;
    }
    let alive = true;
    setState((prev) => ({ ...prev, loading: true, error: undefined }));
    api(url)
      .then((data) => {
        if (alive) setState({ data, error: undefined, loading: false });
      })
      .catch((e) => {
        if (alive) setState({ data: undefined, error: e.message, loading: false });
      });
    return () => {
      alive = false;
    };
  }, [url, skip, tick]);

  return { ...state, reload };
}
