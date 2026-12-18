import { useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { parseFiltersFromSearchParams, buildSearchParamsFromFilters } from '@/utils/queryParams';

export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => parseFiltersFromSearchParams(searchParams), [searchParams]);

  const updateFilters = useCallback(
    (patch, { resetPage = true } = {}) => {
      const next = {
        ...filters,
        ...patch,
        page: resetPage ? 1 : patch.page || filters.page,
      };
      setSearchParams(buildSearchParamsFromFilters(next), { replace: true });
    },
    [filters, setSearchParams]
  );

  const clearFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  return { filters, updateFilters, clearFilters };
}
