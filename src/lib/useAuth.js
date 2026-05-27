import { useState, useEffect, useCallback } from 'react';
import { api, tokenStore } from './api/client.js';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!tokenStore.get()) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { user } = await api('/auth/me');
      setUser(user);
    } catch {
      tokenStore.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function signIn(email, password) {
    const { token, user } = await api('/auth/signin', {
      method: 'POST',
      body: { email, password, website: '' /* honeypot */ },
    });
    tokenStore.set(token);
    setUser(user);
    return user;
  }

  async function signUp(email, password) {
    const { token, user } = await api('/auth/signup', {
      method: 'POST',
      body: { email, password, website: '' /* honeypot */ },
    });
    tokenStore.set(token);
    setUser(user);
    return user;
  }

  async function signOut() {
    tokenStore.clear();
    setUser(null);
  }

  return {
    user,
    role: user?.role || null,
    loading,
    isAdmin: user?.role === 'admin',
    signIn,
    signUp,
    signOut,
  };
}
