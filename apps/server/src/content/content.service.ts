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

const SECTION_CONFIG: Record<string, { label: string; order: number }> = {
  'brand-guidelines': { label: 'Brand Guidelines', order: 10 },
  'design-system': { label: 'Design System', order: 20 },
  documentation: { label: 'Documentation', order: 30 },
  resources: { label: 'Resources', order: 40 },
};

const DEFAULT_CATEGORY: ContentCategory = 'design-system';
const FALLBACK_CATEGORY: ContentCategory = 'resources';

@Injectable()
export class ContentService {
  private readonly contentPath = join(process.cwd(), '../../content');

  async getPage(slug: string): Promise<ContentPage> {
    try {
      const { content } = await this.findContentFile(slug);
      const parsed = this.parseContentFile(content, slug);
      return parsed.page;
    } catch (error) {
      throw new NotFoundException(`Page with slug "${slug}" not found`);
    }
  }

  async getIndex(): Promise<ContentIndex> {
    const entries = await this.loadAllContentPages();
    const navigation = this.buildNavigation(entries);
    const pages = entries.map((entry) => entry.page);

    return {
      navigation,
      pages,
      updatedAt: new Date().toISOString(),
    };
  }

  async getAllPages(): Promise<ContentPage[]> {
    const entries = await this.loadAllContentPages();
    return entries.map((entry) => entry.page);
  }

  private async findContentFile(slug: string): Promise<{ filePath: string; content: string }> {
    const possiblePaths = [
      join(this.contentPath, `${slug}.mdx`),
      join(this.contentPath, `${slug}.md`),
      join(this.contentPath, `${slug}/index.mdx`),
      join(this.contentPath, `${slug}/index.md`),
    ];

    for (const path of possiblePaths) {
      try {
        const content = await fs.readFile(path, 'utf-8');
        return { filePath: path, content };
      } catch (error) {
        // Continue searching
      }
    }

    const attemptedPaths = possiblePaths.map((p) => p).join(', ');
    throw new NotFoundException(`File not found. Attempted paths: ${attemptedPaths}`);
  }

  private async loadAllContentPages(): Promise<ParsedContent[]> {
    const files = await this.collectMarkdownFiles();
    const results: ParsedContent[] = [];

    for (const relativePath of files) {
      const fullPath = join(this.contentPath, relativePath);
      const fileContent = await fs.readFile(fullPath, 'utf-8');
      const slug = this.toSlug(relativePath);
      const parsed = this.parseContentFile(fileContent, slug);
      results.push(parsed);
    }

    return results;
  }

  private parseContentFile(fileContent: string, slug: string): ParsedContent {
    const { data, content } = matter(fileContent);
    const title = data.title || this.formatLabel(slug.split('/').pop() ?? slug);
    const category = this.resolveCategory(data.category, slug);

    const sections =
      Array.isArray(data.sections) && data.sections.length > 0
        ? data.sections
        : [
            {
              id: 'main',
              title,
              description: data.description,
              body: content,
            },
          ];

    const page: ContentPage = {
      slug,
      title,
      summary: data.summary || data.description || '',
      category,
      hero: data.hero,
      sections,
      resources: data.resources,
      lastUpdated: data.lastUpdated,
      tags: data.tags,
    };

    return {
      page,
      navOrder: typeof data.navOrder === 'number' ? data.navOrder : undefined,
      navLabel: typeof data.navTitle === 'string' ? data.navTitle : undefined,
      category,
    };
  }

  private async collectMarkdownFiles(relativePath = ''): Promise<string[]> {
    const directory = join(this.contentPath, relativePath);
    const entries = await fs.readdir(directory, { withFileTypes: true });
    const files: string[] = [];

    for (const entry of entries) {
      if (entry.name.startsWith('.')) {
        continue;
      }

      const entryRelativePath = relativePath ? `${relativePath}/${entry.name}` : entry.name;

      if (entry.isDirectory()) {
        const childFiles = await this.collectMarkdownFiles(entryRelativePath);
        files.push(...childFiles);
        continue;
      }

      if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) {
        files.push(entryRelativePath);
      }
    }

    return files;
  }

  private toSlug(relativePath: string): string {
    return relativePath.replace(/\\/g, '/').replace(/\.(mdx?|md)$/i, '');
  }

  private formatLabel(value: string): string {
    return value
      .split(/[-_]/)
      .filter(Boolean)
      .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
      .join(' ');
  }

  private resolveCategory(categoryField: unknown, slug: string): ContentCategory {
    const candidate =
      typeof categoryField === 'string' ? categoryField.toLowerCase() : undefined;
    const segments = slug
      .split('/')
      .filter(Boolean)
      .map((segment) => segment.toLowerCase());

    for (const segment of segments) {
      if (SECTION_CONFIG[segment]) {
        return segment as ContentCategory;
      }
    }

    return segments.length === 0 ? DEFAULT_CATEGORY : FALLBACK_CATEGORY;
  }

  private buildNavigation(entries: ParsedContent[]): NavigationItem[] {
    const sections = new Map<string, SectionNode>();

    for (const [key, config] of Object.entries(SECTION_CONFIG)) {
      sections.set(key, {
        item: {
          id: key,
          label: config.label,
          href: `/${key}`,
        },
        order: config.order,
        hasPage: false,
        children: new Map<string, NavMapNode>(),
      });
    }

    for (const entry of entries) {
      const categoryKey =
        entry.category && sections.has(entry.category)
          ? entry.category
          : (FALLBACK_CATEGORY as string);

      let section = sections.get(categoryKey);
      if (!section) {
        section = {
          item: {
            id: categoryKey,
            label: this.formatLabel(categoryKey),
            href: `/${categoryKey}`,
          },
          order: Number.MAX_SAFE_INTEGER,
          hasPage: false,
          children: new Map<string, NavMapNode>(),
        };
        sections.set(categoryKey, section);
      }

      const segments = entry.page.slug.split('/').filter(Boolean);
      const relativeSegments =
        segments.length > 0 && segments[0] === categoryKey
          ? segments.slice(1)
          : segments;

      if (relativeSegments.length === 0) {
        section.item.href = `/${entry.page.slug}`;
        section.hasPage = true;
        section.order = entry.navOrder ?? section.order;
        continue;
      }

      let currentMap = section.children;

      relativeSegments.forEach((segment, index) => {
        const isLeaf = index === relativeSegments.length - 1;
        const pathSegments = [categoryKey, ...relativeSegments.slice(0, index + 1)];
        const path = pathSegments.join('/');
        let node = currentMap.get(path);

        if (!node) {
          node = {
            item: {
              id: path,
              label: isLeaf ? entry.navLabel ?? entry.page.title : this.formatLabel(segment),
              href: `/${path}`,
            },
            children: new Map<string, NavMapNode>(),
            order: isLeaf ? entry.navOrder : undefined,
            hasPage: isLeaf,
          };
          currentMap.set(path, node);
        }

        if (isLeaf) {
          node.item.label = entry.navLabel ?? entry.page.title;
          node.item.href = `/${entry.page.slug}`;
          node.order = entry.navOrder ?? node.order;
          node.hasPage = true;
        }

        currentMap = node.children;
      });
    }

    const convert = (nodesMap: Map<string, NavMapNode>): NavigationItem[] => {
      const nodes = Array.from(nodesMap.values());

      nodes.sort((a, b) => {
        const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
        const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
        if (orderA !== orderB) {
          return orderA - orderB;
        }
        return a.item.label.localeCompare(b.item.label);
      });

      return nodes.map((node) => {
        const children = convert(node.children);
        const item: NavigationItem = {
          ...node.item,
          children: children.length > 0 ? children : undefined,
        };

        if (!node.hasPage && children.length > 0) {
          item.href = children[0].href;
        }

        return item;
      });
    };

    const navigation = Array.from(sections.values())
      .filter((section) => section.hasPage || section.children.size > 0)
      .sort((a, b) => a.order - b.order)
      .map((section) => {
        const children = convert(section.children);
        const item: NavigationItem = {
          ...section.item,
          children: children.length > 0 ? children : undefined,
        };

        if (!section.hasPage && children.length > 0) {
          item.href = children[0].href;
        }

        return item;
      });

    return navigation;
  }
}

interface ParsedContent {
  page: ContentPage;
  category: ContentCategory;
  navLabel?: string;
  navOrder?: number;
}

interface NavMapNode {
  item: NavigationItem;
  children: Map<string, NavMapNode>;
  order?: number;
  hasPage: boolean;
}

interface SectionNode {
  item: NavigationItem;
  order: number;
  hasPage: boolean;
  children: Map<string, NavMapNode>;
}
