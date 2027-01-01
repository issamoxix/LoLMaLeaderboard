import { useCallback, useEffect, useRef, useState } from "react";

// Loads one page of a ladder endpoint. Ignores responses that arrive after a
// newer request, so fast page changes can't show stale rows.
export default function useLadder(url) {
  const [state, setState] = useState({ loading: true });
  const latest = useRef(0);

  const refresh = useCallback(async () => {
    const id = ++latest.current;
    setState((s) => ({ total: s.total, loading: true }));
    let next = { error: true, loading: false };
    try {
      const res = await fetch(url);
      const json = await res.json();
      if (res.ok && Array.isArray(json.data)) {
        next = {
          data: json.data,
          total: json.count ?? json.ct,
          loading: false,
        };
      }
    } catch (e) {
      // keep the error state
    }
    if (id === latest.current) setState(next);
  }, [url]);

  useEffect(() => {
    refresh();
    return () => {
      latest.current++;
    };
  }, [refresh]);

  return { ...state, refresh };
}
