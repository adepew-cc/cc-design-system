import axios from 'axios';
import type { ContentPage, ContentIndex, ContentResponse } from '@cc/design-content-model';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contentApi = {
  getIndex: async (): Promise<ContentIndex> => {
    const { data } = await api.get<ContentIndex>('/content/index');
    return data;
  },

  getAllPages: async (): Promise<ContentPage[]> => {
    const { data} = await api.get<ContentPage[]>('/content/pages');
    return data;
  },

  getPage: async (slug: string): Promise<ContentResponse> => {
    const { data } = await api.get<ContentResponse>(`/content/pages/${slug}`);
    return data;
  },
};
