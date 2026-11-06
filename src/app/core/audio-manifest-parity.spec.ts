import { AudioManifestV1, resolveAudio, validateAudioManifest } from './audio-resolver';
import contractCases from '../../assets/data/audio-manifest-contract-cases.v1.json';

describe('Audio manifest shared Python/TypeScript contract', () => {
  for (const testCase of contractCases.cases) {
    it(testCase.name, () => {
      if (!testCase.valid) {
        expect(() => validateAudioManifest(testCase.manifest)).toThrow();
        return;
      }

      const manifest: AudioManifestV1 = validateAudioManifest(testCase.manifest);

      for (const lookup of testCase.lookups ?? []) {
        const result = resolveAudio(
          manifest,
          lookup.id,
          lookup.language as 'nb' | 'sv'
        );

        expect(result.status).toBe(lookup.status);
        expect(result.path).toBe(lookup.path);
      }
    });
  }
});
