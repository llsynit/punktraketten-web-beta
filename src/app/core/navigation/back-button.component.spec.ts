import { backButtonLabels } from './back-button.component';

describe('backButtonLabels', () => {
  it('uses a translated fallback when no destination is available', () => {
    expect(backButtonLabels(null, 'Tilbake', 'Tilbake til {destination}')).toEqual({
      readingLabel: 'Tilbake',
      visibleLabel: 'Tilbake',
    });
  });

  it('includes the destination in the accessible label', () => {
    expect(backButtonLabels({ text: 'Romstasjonen' }, 'Tilbake', 'Tilbake til {destination}')).toEqual({
      readingLabel: 'Tilbake til Romstasjonen',
      visibleLabel: 'Romstasjonen',
    });
  });

  it('uses the title if the destination has no text', () => {
    expect(backButtonLabels({ title: 'Oppdrag' }, 'Tilbake', 'Tilbake til {destination}').readingLabel)
      .toBe('Tilbake til Oppdrag');
  });
});
