import { Injectable, NotFoundException } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import type {
  ContentPage,
  ContentIndex,
  NavigationItem,
  ContentCategory,
} from '@cc/design-content-model';

@Injectable()
export class ContentService {
  private readonly contentPath = join(process.cwd(), '../../content');

  async getPage(slug: string): Promise<ContentPage> {
    try {
      const filePath = join(this.contentPath, `${slug}.mdx`);
      const fileContent = await fs.readFile(filePath, 'utf-8');
      const { data, content } = matter(fileContent);

      return {
        slug,
        title: data.title || slug,
        summary: data.summary || '',
        category: data.category as ContentCategory || 'overview',
        hero: data.hero,
        sections: data.sections || [{
          id: 'main',
          title: data.title || slug,
          body: content,
        }],
        resources: data.resources,
        lastUpdated: data.lastUpdated,
        tags: data.tags,
      };
    } catch (error) {
      throw new NotFoundException(`Page with slug "${slug}" not found`);
    }
  }

  async getIndex(): Promise<ContentIndex> {
    // TODO: Build this dynamically from file system or a static JSON file
    const navigation: NavigationItem[] = [
      {
        id: 'get-started',
        label: 'Get Started',
        href: '/get-started',
        children: [
          { id: 'introduction', label: 'Introduction', href: '/get-started/introduction' },
          { id: 'for-designers', label: 'For Designers', href: '/get-started/for-designers' },
          { id: 'for-developers', label: 'For Developers', href: '/get-started/for-developers' },
        ],
      },
      {
        id: 'guidelines',
        label: 'Guidelines',
        href: '/guidelines',
        children: [
          { id: 'accessibility', label: 'Accessibility', href: '/guidelines/accessibility' },
          { id: 'voice-and-tone', label: 'Voice & Tone', href: '/guidelines/voice-and-tone' },
        ],
      },
      {
        id: 'components',
        label: 'Components',
        href: '/components',
      },
      {
        id: 'resources',
        label: 'Resources',
        href: '/resources',
      },
    ];

    return {
      navigation,
      pages: [],
      updatedAt: new Date().toISOString(),
    };
  }

  async getAllPages(): Promise<ContentPage[]> {
    // TODO: Scan content directory and return all pages
    return [];
  }
}
