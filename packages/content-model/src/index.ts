export interface ContentSection {
  id: string;
  title: string;
  description?: string;
  body: string;
  figmaFileId?: string;
  figmaNodeId?: string;
  stories?: StoryEmbed[];
  assets?: AssetLink[];
}

export interface StoryEmbed {
  id: string;
  title: string;
  description?: string;
  iframeUrl?: string;
  storyId?: string;
}

export interface AssetLink {
  id: string;
  label: string;
  url: string;
  type: 'figma' | 'storybook' | 'download' | 'external';
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  children?: NavigationItem[];
}

export interface ContentPage {
  slug: string;
  title: string;
  summary: string;
  category: ContentCategory;
  hero?: PageHero;
  sections: ContentSection[];
  resources?: AssetLink[];
  lastUpdated?: string;
  tags?: string[];
}

export type ContentCategory =
  | 'overview'
  | 'brand-guidelines'
  | 'design-system'
  | 'documentation'
  | 'resources'
  | 'principles'
  | 'guidelines'
  | 'components';

export interface PageHero {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: HeroAction[];
}

export interface HeroAction {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export interface ContentIndex {
  navigation: NavigationItem[];
  pages: ContentPage[];
  updatedAt: string;
}

export interface ContentResponse {
  page: ContentPage;
  index: ContentIndex;
}

