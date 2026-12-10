import { useEffect, useState } from 'react';
import { fetchPublicRepositories } from '../services/api';

const loading = { status: 'loading' };

export function useRepositories() {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(loading);

  useEffect(() => {
    const request = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => request.abort(), 9000);

    fetchPublicRepositories(request.signal)
      .then(repos => { if (active) setResult({ status: 'ready', repos }); })
      .catch(() => { if (active) setResult({ status: 'error' }); })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      active = false;
      window.clearTimeout(timeout);
      request.abort();
    };
  }, [attempt]);

  function retry() {
    setResult(loading);
    setAttempt(value => value + 1);
  }

  return { ...result, retry };
}
