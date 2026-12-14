export type PublishStatus = "draft" | "published";
export type MediaSourceType = "upload" | "google-drive" | "placeholder";

export interface MediaItem {
  url: string;
  sourceType: MediaSourceType;
  sourceUrl?: string;
  alt?: string;
}

export interface CmsActivity {
  id: string;
  slug: string;
  title: string;
  category: string;
  eventDate: string; // YYYY-MM-DD (optional / empty string if not set)
  scheduleLabel: string;
  sourceRef: string;
  summary: string;
  details: string;
  thumbnail: MediaItem | null;
  gallery: MediaItem[];
  publishStatus: PublishStatus;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CmsMoment {
  id: string;
  code: string;
  title: string;
  caption: string;
  eventDate: string; // YYYY-MM-DD
  category: string;
  photo: MediaItem | null;
  photos?: MediaItem[];
  sortOrder: number;
  publishStatus: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CmsDatabase {
  activities: CmsActivity[];
  moments: CmsMoment[];
  memberPhotos?: Record<string, MediaItem>;
}
