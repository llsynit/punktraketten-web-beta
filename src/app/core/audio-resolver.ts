/** Isolated v1 audio-manifest resolver. No network calls or playback side effects. */
export type AudioLanguage = 'nb' | 'sv';
export interface AudioManifestV1 {
  schemaVersion: 1;
  resources: Record<string, Partial<Record<AudioLanguage, string>>>;
}

const RESOURCE_ID = /^[a-z0-9][a-z0-9._-]*$/;
const AUDIO_EXT = /\.(aac|mp3|wav|ogg|m4a)$/i;
const LANGUAGES: ReadonlyArray<string> = ['nb', 'sv'];

export class AudioManifestValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AudioManifestValidationError';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function assertKeys(actual: string[], expected: string[], context: string): void {
  if (actual.length !== expected.length || actual.some(key => !expected.includes(key))) {
    throw new AudioManifestValidationError(`${context}: unexpected or missing fields`);
  }
}

function validatePath(path: unknown, context: string): asserts path is string {
  if (typeof path !== 'string' || !path.startsWith('/assets/audio/') ||
      /[\\?#%\x00]/.test(path) ||
      path.split('/').slice(1).some(segment => !segment || segment === '.' || segment === '..') ||
      !AUDIO_EXT.test(path)) {
    throw new AudioManifestValidationError(`${context}: invalid audio path`);
  }
}

/** Validate already-parsed data. JSON duplicate-key rejection must happen before parsing. */
export function validateAudioManifest(value: unknown): AudioManifestV1 {
  if (!isRecord(value)) {
    throw new AudioManifestValidationError('Manifest must be an object');
  }
  assertKeys(Object.keys(value), ['schemaVersion', 'resources'], 'manifest');
  if (value['schemaVersion'] !== 1 || !isRecord(value['resources'])) {
    throw new AudioManifestValidationError('Expected schemaVersion 1 and resources object');
  }
  for (const [id, variants] of Object.entries(value['resources'])) {
    if (!RESOURCE_ID.test(id) || !isRecord(variants) || Object.keys(variants).length === 0) {
      throw new AudioManifestValidationError(`${id}: invalid resource mapping`);
    }
    for (const [language, path] of Object.entries(variants)) {
      if (!LANGUAGES.includes(language)) {
        throw new AudioManifestValidationError(`${id}: unsupported language ${language}`);
      }
      validatePath(path, `${id}/${language}`);
    }
  }
  return value as unknown as AudioManifestV1;
}

export type AudioResolution =
  | { status: 'found'; path: string }
  | { status: 'missing_variant'; path: null };

export function resolveAudio(
  manifest: AudioManifestV1,
  resourceId: string,
  language: AudioLanguage
): AudioResolution {
  validateAudioManifest(manifest);
  if (!LANGUAGES.includes(language)) {
    throw new AudioManifestValidationError(`Unsupported language: ${language}`);
  }
  const path = manifest.resources[resourceId]?.[language];
  return path === undefined
    ? { status: 'missing_variant', path: null }
    : { status: 'found', path };
}
