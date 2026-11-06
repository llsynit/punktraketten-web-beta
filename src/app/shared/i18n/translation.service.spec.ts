import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TranslationService } from './translation.service';

describe('TranslationService', () => {
  let service: TranslationService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(TranslationService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads and caches the Norwegian dictionary', () => {
    const actual: string[] = [];
    service.translate$('navigation.choosePlanet').subscribe(value => actual.push(value));
    service.translate$('navigation.chooseMission').subscribe(value => actual.push(value));
    http.expectOne('/assets/i18n/nb.json').flush({ navigation: { choosePlanet: 'Velg planet', chooseMission: 'Velg oppdrag' } });
    expect(actual).toEqual(['Velg planet', 'Velg oppdrag']);
  });

  it('uses a safe fallback when a key is missing', () => {
    let actual = '';
    service.translate$('navigation.choosePlanet').subscribe(value => actual = value);
    http.expectOne('/assets/i18n/nb.json').flush({});
    expect(actual).toBe('Velg planet');
  });

  it('interpolates parameters without injecting HTML', () => {
    let actual = '';
    service.translate$('message', { name: '<b>A</b>' }).subscribe(value => actual = value);
    http.expectOne('/assets/i18n/nb.json').flush({ message: 'Hei {name}' });
    expect(actual).toBe('Hei <b>A</b>');
  });
  it('returns the key when no translation or fallback exists', () => {
    let actual = '';
    service.translate$('missing.key').subscribe(value => actual = value);
    http.expectOne('/assets/i18n/nb.json').flush({});
    expect(actual).toBe('missing.key');
  });

  it('falls back on HTTP failure and retries on a later lookup', () => {
    spyOn(console, 'error');
    let first = '';
    service.translate$('navigation.choosePlanet').subscribe(value => first = value);
    http.expectOne('/assets/i18n/nb.json').flush('Unavailable', { status: 503, statusText: 'Unavailable' });
    expect(first).toBe('Velg planet');

    let second = '';
    service.translate$('navigation.choosePlanet').subscribe(value => second = value);
    http.expectOne('/assets/i18n/nb.json').flush({ navigation: { choosePlanet: 'Velg planet igjen' } });
    expect(second).toBe('Velg planet igjen');
  });

  it('resolves breadcrumb accessibility text from the dictionary', () => {
    let actual = '';
    service.translate$('navigation.breadcrumbs').subscribe(value => actual = value);
    http.expectOne('/assets/i18n/nb.json').flush({ navigation: { breadcrumbs: 'Brødsmulesti' } });
    expect(actual).toBe('Brødsmulesti');
  });

  it('has Norwegian fallbacks for status and error messages', () => {
    const actual: string[] = [];
    service.translate$('status.loading').subscribe(value => actual.push(value));
    service.translate$('errors.contentLoadFailed').subscribe(value => actual.push(value));
    http.expectOne('/assets/i18n/nb.json').flush({});
    expect(actual).toEqual(['Henter …', 'Noe gikk galt da innholdet skulle hentes.']);
  });

  it('resolves audio and navigation button labels from the dictionary', () => {
    const actual: string[] = [];
    service.translate$('audio.listenToInstruction').subscribe(value => actual.push(value));
    service.translate$('audio.playSound').subscribe(value => actual.push(value));
    service.translate$('audio.toggleInstruction').subscribe(value => actual.push(value));
    service.translate$('actions.next').subscribe(value => actual.push(value));
    service.translate$('actions.finish').subscribe(value => actual.push(value));
    http.expectOne('/assets/i18n/nb.json').flush({
      audio: {
        listenToInstruction: 'Hør instruksjonen',
        playSound: 'Spill av lyd',
        toggleInstruction: 'Start eller stopp instruksjonen',
      },
      actions: { next: 'Gå videre', finish: 'Avslutt' },
    });
    expect(actual).toEqual([
      'Hør instruksjonen', 'Spill av lyd', 'Start eller stopp instruksjonen', 'Gå videre', 'Avslutt',
    ]);
  });

  it('uses Norwegian fallbacks for audio and navigation labels', () => {
    const actual: string[] = [];
    service.translate$('audio.listenToInstruction').subscribe(value => actual.push(value));
    service.translate$('audio.playSound').subscribe(value => actual.push(value));
    service.translate$('audio.toggleInstruction').subscribe(value => actual.push(value));
    service.translate$('actions.next').subscribe(value => actual.push(value));
    service.translate$('actions.finish').subscribe(value => actual.push(value));
    http.expectOne('/assets/i18n/nb.json').flush({});
    expect(actual).toEqual([
      'Lytt på instruksjon', 'Spill lyd', 'Spill av eller stopp instruksjon', 'Neste', 'Ferdig',
    ]);
  });

  it('provides Norwegian fallbacks for dynamic navigation labels', () => {
    const actual: string[] = [];
    service.translate$('navigation.chooseContent').subscribe(value => actual.push(value));
    service.translate$('navigation.travelTo').subscribe(value => actual.push(value));
    http.expectOne('/assets/i18n/nb.json').flush({});
    expect(actual).toEqual(['Velg innhold', 'Reis til']);
  });

  it('provides Norwegian fallbacks for location headings', () => {
    const actual: string[] = [];
    for (const key of [
      'navigation.homeBase',
      'navigation.chooseMissionHeading',
      'navigation.choosePlanetHeading',
      'navigation.welcomeTo',
      'navigation.allStations',
    ]) {
      service.translate$(key).subscribe(value => actual.push(value));
    }
    http.expectOne('/assets/i18n/nb.json').flush({});
    expect(actual).toEqual([
      'Rombasen', 'Velg et oppdrag', 'Velg en planet', 'Velkommen til', 'Alle stasjoner',
    ]);
  });


});
