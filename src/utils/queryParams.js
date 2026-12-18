export function parseFiltersFromSearchParams(searchParams) {
  return {
    transactionType: searchParams.get('transactionType') || '',
    segment: searchParams.get('segment') || '',
    locality: searchParams.get('locality') || '',
    propertyType: searchParams.get('propertyType') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    bathrooms: searchParams.get('bathrooms') || '',
    minArea: searchParams.get('minArea') || '',
    furnishing: searchParams.get('furnishing') || '',
    possessionStatus: searchParams.get('possessionStatus') || '',
    availabilityStatus: searchParams.get('availabilityStatus') || '',
    sort: searchParams.get('sort') || 'newest',
    page: Number(searchParams.get('page')) || 1,
    q: searchParams.get('q') || '',
  };
}

export function buildSearchParamsFromFilters(filters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      if (key === 'sort' && value === 'newest') return;
      if (key === 'page' && Number(value) <= 1) return;
      params.set(key, String(value));
    }
  });
  return params;
}
