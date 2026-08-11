export type MediaType = 'image' | 'video' | 'audio' | 'carousel';
export type IngestionSource = 'upload' | 'instagram' | 'tiktok' | 'youtube';

export interface MediaAsset {
  id: string;
  storageKey: string;
  publicUrl: string;
  mimeType: string;
  sizeBytes: number;
  width?: number;
  height?: number;
  durationSeconds?: number;
  fps?: number;
  createdAt: Date;
}

export interface ContentItem {
  id: string;
  workspaceId: string;
  sourceType: IngestionSource;
  mediaType: MediaType;
  originalUrl?: string;
  mediaAssets: MediaAsset[];
  status: 'pending' | 'processing' | 'analyzed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}
