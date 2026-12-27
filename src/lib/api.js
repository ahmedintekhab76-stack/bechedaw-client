'use client';
// One place for every request to the Express backend
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { authClient } from './auth-client';

const BASE = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (auth) {
    // Ask BetterAuth for a fresh JWT and send it to the backend
    const { data } = await authClient.token();
    if (data?.token) headers.Authorization = `Bearer ${data.token}`;
  }
  const response = await fetch(`${BASE}/api${path}`, { method, headers, body: body && JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || 'Request failed');
  return result;
}

// Loads data and gives { data, loading, error, reload }
export function useApi(path, options = {}) {
  const [state, setState] = useState({ data: null, loading: Boolean(path), error: '' });
  const useAuth = options.auth !== false;

  const reload = useCallback(async () => {
    if (!path) return;
    try {
      const data = await api(path, { auth: useAuth });
      setState({ data, loading: false, error: '' });
    } catch (error) {
      setState({ data: null, loading: false, error: error.message });
    }
  }, [path, useAuth]);

  useEffect(() => {
    setState((old) => ({ ...old, loading: Boolean(path), error: '' }));
    reload();
  }, [reload, path]);

  return { ...state, reload };
}

// Runs an action and shows a success or error toast
export async function send(path, method, body, done) {
  try {
    const result = await api(path, { method, body });
    toast.success(result.message || 'Done');
    await done?.(result);
    return result;
  } catch (error) {
    toast.error(error.message);
    return null;
  }
}
