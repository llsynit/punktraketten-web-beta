import { appAssetPath } from '../core/app-asset-path';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import { LearnSectionModel } from './models/learn-section.model';

interface PunkNode {
  name: string;
  slug: string;
  type: string;
  guid?: string;
  audio?: string;
  items?: PunkNode[];
  content?: any;
}

@Injectable()
export class LearnService {
  private data$ = this.http.get<PunkNode[]>(appAssetPath('/assets/data/punktraketten-dev.json')).pipe(
    shareReplay(1)
  );

  constructor(private http: HttpClient) {}

  public getSections(): Observable<LearnSectionModel[]> {
    return this.data$.pipe(
      map(tree => {
        const teststasjonen = tree.find(node => node.slug === 'teststasjonen');
        return (teststasjonen?.items ?? []) as LearnSectionModel[];
      })
    );
  }
}