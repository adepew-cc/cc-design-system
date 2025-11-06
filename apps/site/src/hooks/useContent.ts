import { useQuery } from '@tanstack/react-query';
import { contentApi } from '../api/content';

export function useContentIndex() {
  return useQuery({
    queryKey: ['content', 'index'],
    queryFn: () => contentApi.getIndex(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useContentPage(slug: string) {
  return useQuery({
    queryKey: ['content', 'page', slug],
    queryFn: () => contentApi.getPage(slug),
    enabled: !!slug,
  });
}

export function useAllPages() {
  return useQuery({
    queryKey: ['content', 'pages'],
    queryFn: () => contentApi.getAllPages(),
    staleTime: 1000 * 60 * 5,
  });
}

