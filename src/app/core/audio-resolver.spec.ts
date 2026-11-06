import { AudioManifestV1, resolveAudio, validateAudioManifest } from './audio-resolver';

describe('AudioResolver manifest v1', () => {
  const manifest: AudioManifestV1 = {
    schemaVersion: 1,
    resources: {
      'exercise.example': {
        nb: '/assets/audio/nb/oppgave-01.aac',
        sv: '/assets/audio/sv/uppgift-99.wav'
      },
      'exercise.swedish-only': { sv: '/assets/audio/sv/bara-svenska.mp3' }
    }
  };

  it('supports distinct filenames per language', () => {
    expect(resolveAudio(manifest, 'exercise.example', 'nb')).toEqual({
      status: 'found', path: '/assets/audio/nb/oppgave-01.aac'
    });
    expect(resolveAudio(manifest, 'exercise.example', 'sv')).toEqual({
      status: 'found', path: '/assets/audio/sv/uppgift-99.wav'
    });
  });

  it('never falls back from Norwegian to Swedish', () => {
    expect(resolveAudio(manifest, 'exercise.swedish-only', 'nb')).toEqual({
      status: 'missing_variant', path: null
    });
  });

  it('reports unknown resources without inventing paths', () => {
    expect(resolveAudio(manifest, 'exercise.unknown', 'nb').path).toBeNull();
  });

  it('allows an empty bootstrap manifest', () => {
    expect(validateAudioManifest({ schemaVersion: 1, resources: {} }).resources).toEqual({});
  });

  it('rejects traversal and query fragments', () => {
    for (const path of ['/assets/audio/../secret.wav', '/assets/audio/a.wav?x=1',
                        '/assets/audio//bad.wav', '/assets/audio/a.txt']) {
      expect(() => validateAudioManifest({
        schemaVersion: 1, resources: { test: { nb: path } }
      })).toThrow();
    }
  });

  it('rejects unknown languages and unexpected fields', () => {
    expect(() => validateAudioManifest({
      schemaVersion: 1, resources: { test: { en: '/assets/audio/test.wav' } }
    })).toThrow();
    expect(() => validateAudioManifest({
      schemaVersion: 1, resources: {}, fallback: 'sv'
    })).toThrow();
  });

  it('rejects invalid version, IDs and empty language mappings', () => {
    expect(() => validateAudioManifest({ schemaVersion: true, resources: {} })).toThrow();
    expect(() => validateAudioManifest({ schemaVersion: 1, resources: { 'Bad ID': { nb: '/assets/audio/a.wav' } } })).toThrow();
    expect(() => validateAudioManifest({ schemaVersion: 1, resources: { test: {} } })).toThrow();
  });
});
