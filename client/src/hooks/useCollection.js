import { useEffect, useState } from 'react';

/**
 * Fetch a collection endpoint. Exposes { data, loading, error, source }.
 * The api layer already falls back to bundled content on network failure,
 * so `source === 'static'` lets the UI hint at offline mode without blocking render.
 */
export function useCollection(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null, source: 'api' });

  useEffect(() => {
    let alive = true;
    fetcher()
      .then((res) => {
        if (alive) setState({ data: res.data, loading: false, error: null, source: res.source });
      })
      .catch((err) => {
        if (alive) setState({ data: null, loading: false, error: err.message, source: 'error' });
      });
    return () => {
      alive = false;
    };
  }, [fetcher]);

  return state;
}
