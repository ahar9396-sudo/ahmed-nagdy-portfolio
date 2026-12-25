export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectCategory =
  | 'all'
  | 'medical'
  | 'commercial'
  | 'automotive'
  | 'events'
  | 'motion'
  | 'social'
  | 'longform'
  | 'grading';

export interface ProjectVideo {
  id: string;
  /** File slug matching /media/videos/{slug}.mp4 and /media/posters/{slug}.jpg */
  slug: string;
  /** Optional Vimeo video ID for production streaming */
  vimeoId?: string;
  title: LocalizedText;
  aspect: '9:16' | '16:9' | '1:1';
  duration: string;
  tag: LocalizedText;
  /** Indicates whether local web file is a highlight clip of a longer master */
  isHighlightClip?: boolean;
  masterDuration?: string;
  /** Optional honest classification flag for AI-assisted stylized content */
  isAiAssisted?: boolean;
}

export interface Project {
  slug: string;
  index: string;
  title: LocalizedText;
  client: LocalizedText;
  industry: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  /** Additional honest categories this project legitimately spans (no duplicate cards!) */
  categories?: Exclude<ProjectCategory, 'all'>[];
  categoryLabel: LocalizedText;
  aspect: '9:16' | '16:9' | '1:1';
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
