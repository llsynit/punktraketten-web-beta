export interface ContentNode {
  name: string;
  slug: string;
  type: 'path' | 'exercise' | 'instantAudio';
  guid?: string;
  content?: Record<string, unknown> | null;
  items?: ContentNode[];
}