import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AudioManifestLoaderService } from './audio-manifest-loader.service';

describe('AudioManifestLoaderService', () => {
  let service: AudioManifestLoaderService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AudioManifestLoaderService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(AudioManifestLoaderService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads and validates a manifest without initiating playback', () => {
    let count = -1;
    service.load().subscribe(manifest => count = Object.keys(manifest.resources).length);
    http.expectOne('/assets/data/audio-manifest.v1.json')
      .flush({ schemaVersion: 1, resources: {} });
    expect(count).toBe(0);
  });

  it('propagates invalid manifest errors', () => {
    let failed = false;
    service.load().subscribe({ error: () => failed = true });
    http.expectOne('/assets/data/audio-manifest.v1.json')
      .flush({ schemaVersion: 1, resources: { a: { en: '/assets/audio/a.mp3' } } });
    expect(failed).toBeTrue();
  });

  it('propagates HTTP errors rather than silently using another language', () => {
    let failed = false;
    service.load().subscribe({ error: () => failed = true });
    http.expectOne('/assets/data/audio-manifest.v1.json')
      .flush('missing', { status: 404, statusText: 'Not Found' });
    expect(failed).toBeTrue();
  });
});
