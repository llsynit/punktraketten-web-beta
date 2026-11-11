import { appAssetPath } from '../core/app-asset-path';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import { ContentNode } from './models/content-node.model';

interface RawContentNode {
  name?: unknown;
  slug?: unknown;
  type?: unknown;
  guid?: unknown;
  content?: unknown;
  items?: unknown;
}

@Injectable()
export class ContentRepository {
  private readonly data$ = this.http
    .get<RawContentNode[]>(appAssetPath('/assets/data/punktraketten-dev.json'))
    .pipe(
      map((tree) => this.normalizeTree(tree)),
      shareReplay(1)
    );

  constructor(private http: HttpClient) {}

  public getContentTree(): Observable<ContentNode[]> {
    return this.data$;
  }

  public getRootExerciseNodes(): Observable<ContentNode[]> {
    return this.data$.pipe(
      map((tree) => tree.filter((node) => node.slug !== 'teststasjonen'))
    );
  }

  private normalizeTree(nodes: unknown): ContentNode[] {
    if (!Array.isArray(nodes)) {
      return [];
    }

    return nodes
      .map((node, index) => this.normalizeNode(node, `node-${index + 1}`))
      .filter((node): node is ContentNode => node !== null);
  }

  private normalizeNode(node: unknown, fallbackSlug: string): ContentNode | null {
    if (!this.isRecord(node)) {
      return null;
    }

    const raw = node as RawContentNode;

    const name = this.asString(raw.name).trim() || fallbackSlug;
    const slug = this.asString(raw.slug).trim() || this.slugify(name) || fallbackSlug;
    const type = this.normalizeType(raw.type, raw.content, raw.items);
    const guid = this.asString(raw.guid).trim() || slug;
    const content = this.normalizeContent(raw.content);
    const items = this.normalizeChildren(raw.items);

    return {
      name,
      slug,
      type,
      guid,
      content,
      items,
    };
  }

  private normalizeChildren(items: unknown): ContentNode[] {
    if (!Array.isArray(items)) {
      return [];
    }

    return items
      .map((item, index) => this.normalizeNode(item, `node-${index + 1}`))
      .filter((node): node is ContentNode => node !== null);
  }

  private normalizeContent(content: unknown): Record<string, unknown> | null {
    if (!this.isRecord(content)) {
      return null;
    }

    return { ...content };
  }

  private normalizeType(
    type: unknown,
    content: unknown,
    items: unknown
  ): ContentNode['type'] {
    const typeString = this.asString(type).trim().toLowerCase();

    if (typeString === 'path') {
      return 'path';
    }

    if (typeString === 'exercise') {
      return 'exercise';
    }

    if (typeString === 'instantaudio') {
      return 'instantAudio';
    }

    const hasItems = Array.isArray(items) && items.length > 0;
    const hasContent = this.isRecord(content) && Object.keys(content).length > 0;

    if (hasItems) {
      return 'path';
    }

    if (hasContent && typeof content['audio'] === 'string' && !('contentType' in content)) {
      return 'instantAudio';
    }

    if (hasContent) {
      return 'exercise';
    }

    return 'path';
  }

  private asString(value: unknown): string {
    return typeof value === 'string' ? value : '';
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private slugify(value: string): string {
    return (
      value
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'item'
    );
  }
}