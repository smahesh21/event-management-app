import { PaginationResult } from '../types';

export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number
): PaginationResult<T> {
  const safePageSize = pageSize > 0 ? pageSize : 5;
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / safePageSize);
  const currentPage = Math.min(Math.max(1, page), totalPages || 1);
  const start = (currentPage - 1) * safePageSize;
  const data = items.slice(start, start + safePageSize);

  return { data, totalPages, currentPage, totalItems };
}
