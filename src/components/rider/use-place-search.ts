import { useEffect } from "react";

import { useLazySearchPlacesQuery } from "@/store/ride-api";

import { useDebouncedValue } from "./use-debounced-value";

/** Debounced search. A newer term aborts the request still in flight. */
export function usePlaceSearch(query: string) {
  const term = query.trim();
  const debounced = useDebouncedValue(term, 300);
  const [search, result] = useLazySearchPlacesQuery();

  useEffect(() => {
    if (!debounced) return;
    const request = search(debounced, true);
    // RTK Query passes this through as the AbortSignal given to `queryFn`.
    return () => request.abort();
  }, [debounced, search]);

  const settled = term === debounced && result.originalArgs === debounced && !result.isFetching;

  return {
    results: settled ? result.currentData : undefined,
    isLoading: term !== "" && !settled,
    isError: settled && result.isError,
  };
}
