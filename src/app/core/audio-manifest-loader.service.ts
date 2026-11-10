import { appAssetPath } from './app-asset-path';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AudioManifestV1, validateAudioManifest } from './audio-resolver';

/** Opt-in manifest loader. Does not modify playback or fetch anything until load() is called. */
@Injectable({ providedIn: 'root' })
export class AudioManifestLoaderService {
  private readonly manifestUrl = appAssetPath('/assets/data/audio-manifest.v1.json');

  constructor(private readonly http: HttpClient) {}

  load(): Observable<AudioManifestV1> {
    // Parsing with JSON.parse cannot detect duplicate object keys. The manifest
    // must also pass the Python load_manifest() duplicate-key check at release time.
    return this.http.get<unknown>(this.manifestUrl).pipe(
      map(data => validateAudioManifest(data))
    );
  }
}
