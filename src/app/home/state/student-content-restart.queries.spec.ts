import { RouterStateModel } from '@ngxs/router-plugin';
import { StudentContentQueries } from './student-content.queries';
import { StudentContentStateModel } from './student-content.state';

describe('StudentContentQueries mission restart', () => {
  const mission = '/ovningar/planet/omrade/oppdrag';
  const state = {
    tree: [{
      slug: 'planet',
      items: [{
        slug: 'omrade',
        children: [{
          slug: 'oppdrag',
          type: 'path',
          items: [
            { slug: 'undermeny', type: 'path' },
            { key: 'oppgave-b', slug: 'visningsnavn', type: 'exercise' },
            { slug: 'oppgave-a', type: 'exercise' },
          ],
        }, { slug: 'tomt', type: 'path', items: [] }],
      }],
    }],
  } as unknown as StudentContentStateModel;
  const router = (url: string) => ({ state: { url } } as RouterStateModel);

  it('resolves the first exercise in tree order from the completion URL', () => {
    const restart = StudentContentQueries.restartMissionUrl();
    expect(restart(state, router(mission + '/slut?x=1#ferdig')))
      .toBe(mission + '/oppgave-b');
    expect(restart(state, router(mission + '/oppgave-b'))).toBeNull();
    expect(restart(state, router(mission + '/slut'))).toBe(mission + '/oppgave-b');
  });

  it('keeps automatic first-exercise navigation off the completion route', () => {
    const auto = StudentContentQueries.firstExerciseChildUrl();
    expect(auto(state, router(mission))).toBe(mission + '/oppgave-b');
    expect(auto(state, router(mission + '/slut'))).toBeNull();
  });

  it('returns null when the mission is missing or has no exercises', () => {
    const restart = StudentContentQueries.restartMissionUrl();
    expect(restart(state, router('/ovningar/planet/omrade/ukjent/slut'))).toBeNull();
    expect(restart(state, router('/ovningar/planet/omrade/tomt/slut'))).toBeNull();
    expect(restart(state, router(mission))).toBeNull();
    expect(restart(state, undefined)).toBeNull();
  });
});
