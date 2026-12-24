export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectCategory =
  | 'all'
  | 'commercial'
  | 'medical'
  | 'events'
  | 'motion'
  | 'food';

export interface ProjectVideo {
  id: string;
  /** File slug matching /media/videos/{slug}.mp4 and /media/posters/{slug}.jpg */
  slug: string;
  /** Optional Vimeo video ID for production streaming */
  vimeoId?: string;
  title: LocalizedText;
  aspect: '9:16' | '16:9';
  duration: string;
  tag: LocalizedText;
  /** Indicates whether local web file is a highlight clip of a longer master */
  isHighlightClip?: boolean;
  masterDuration?: string;
}

export interface Project {
  slug: string;
  index: string;
  title: LocalizedText;
  client: LocalizedText;
  industry: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  aspect: '9:16' | '16:9';
  featured: boolean;
  year: string;
  /** Total asset count discovered in supplied folder */
  totalAssetsCount: number;
  summary: LocalizedText;
  overview: LocalizedText;
  role: LocalizedText;
  creativeDirection: LocalizedText;
  productionProcess: LocalizedText[];
  deliverables: LocalizedText[];
  toolsUsed: string[];
  heroVideoSlug: string;
  posterPosition?: 'object-top' | 'object-center' | 'object-bottom';
  videos: ProjectVideo[];
  accentTint: string;
}
