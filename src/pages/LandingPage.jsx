// src/pages/LandingPage.jsx
import React, { useEffect, useState, useCallback } from 'react';
import UserCard from '../components/UserCard';

/**
 * LandingPage
 * - Loads users from https://dummyjson.com/users
 * - Caches into localStorage key 'users_cache'
 * - Shows loading, error, and a Refresh button
 */
export default function LandingPage() {
  const CACHE_KEY = 'users_cache';
  const API_URL = 'https://dummyjson.com/users';
  const [users, setUsers] = useState(() => {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(!users);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(() => {
    try {
      const ts = localStorage.getItem(`${CACHE_KEY}_ts`);
      return ts ? new Date(parseInt(ts, 10)).toLocaleString() : null;
    } catch {
      return null;
    }
  });

  const fetchUsers = useCallback(async (options = { force: false }) => {
    if (!options.force && users && users.length) return; // already have cached users
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      const data = await res.json();
      const list = data.users ?? data;
      setUsers(list);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(list));
        localStorage.setItem(`${CACHE_KEY}_ts`, Date.now().toString());
      } catch {
        // ignore localStorage errors
      }
      setLastUpdated(new Date().toLocaleString());
    } catch (err) {
      setError(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [users]);

  // On mount: if we have cache, use it; then attempt background refresh
  useEffect(() => {
    if (users && users.length) {
      // background re-fetch to refresh cache without blocking UI
      fetchUsers({ force: true }).catch(() => {});
      setLoading(false);
    } else {
      fetchUsers({ force: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  const handleRefresh = async () => {
    setLoading(true);
    await fetchUsers({ force: true });
  };

  return (
    <section aria-labelledby="landing-heading">
      <div className="page-header">
        <div>
          <h1 id="landing-heading">Users</h1>
          <p className="kv">Browse the users fetched from a demo API.</p>
        </div>
        <div className="flex">
          <button
            className="btn"
            onClick={handleRefresh}
            aria-label="Refresh user list"
            type="button"
          >
            <span className="spinner" aria-hidden={loading ? "false" : "true"} style={{ display: loading ? 'inline-block' : 'none' }} />
            Refresh
          </button>
        </div>
      </div>

      {lastUpdated && <p className="kv">Last updated: {lastUpdated}</p>}

      {loading && !users && (
        <div className="flex" style={{ gap: 12 }}>
          <div className="spinner" aria-hidden="true" />
          <div>Loading users…</div>
        </div>
      )}

      {error && (
        <div role="status" aria-live="polite" style={{ marginTop: 12 }}>
          <div className="form" style={{ borderLeft: '4px solid #ef4444' }}>
            <strong>Unable to load users</strong>
            <div className="kv" style={{ marginTop: 8 }}>{error}</div>
          </div>
        </div>
      )}

      {users && users.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <div className="users-grid" role="list">
            {users.map((u) => (
              <div role="listitem" key={u.id}>
                <UserCard user={u} />
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && (!users || users.length === 0) && !error && (
        <p className="kv">No users available.</p>
      )}
    </section>
  );
}