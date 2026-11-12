import { appAssetPath } from '../../core/app-asset-path';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, of, shareReplay, switchMap } from 'rxjs';

export type InterfaceLanguage = 'nb';
type Translations = Record<string, unknown>;

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly languageSubject = new BehaviorSubject<InterfaceLanguage>('nb');
  readonly language$ = this.languageSubject.asObservable();
  private readonly fallback: Record<string, string> = {
    'app.title': 'Punktraketten',
    'navigation.choosePlanet': 'Velg planet',
    'navigation.chooseMission': 'Velg oppdrag',
    'navigation.breadcrumbs': 'Brødsmulesti',
    'navigation.to': 'Til',
    'navigation.testStation': 'Teststasjonen',
    'navigation.homeBase': 'Rombasen',
    'navigation.chooseContent': 'Velg innhold',
    'navigation.travelTo': 'Reis til',
    'navigation.chooseMissionHeading': 'Velg et oppdrag',
    'navigation.choosePlanetHeading': 'Velg en planet',
    'navigation.welcomeTo': 'Velkommen til',
    'navigation.allStations': 'Alle stasjoner',
    'status.loading': 'Henter …',
    'errors.contentLoadFailed': 'Noe gikk galt da innholdet skulle hentes.',
    'actions.retryLoad': 'Prøv igjen',
    'actions.next': 'Neste',
    'actions.finish': 'Ferdig',
    'audio.listenToInstruction': 'Lytt på instruksjon',
    'audio.stopInstruction': 'Stopp instruksjonen',
    'audio.playSound': 'Spill lyd',
    'audio.toggleInstruction': 'Spill av eller stopp instruksjon',
    'notFound.heading': 'Siden fantes ikke',
    'notFound.description': 'Siden du forsøkte å nå fantes ikke.',
    'notFound.homeLink': 'Gå til startsiden',
  };
  private readonly dictionaries = new Map<string, Observable<Translations>>();

  constructor(private readonly http: HttpClient) {
    document.documentElement.lang = 'nb';
  }

  translate$(key: string, params: Record<string, string | number> = {}): Observable<string> {
    return this.language$.pipe(
      switchMap(language => this.load(language)),
      map(dictionary => this.interpolate(this.lookup(dictionary, key) ?? this.fallback[key] ?? key, params))
    );
  }

  private load(language: InterfaceLanguage): Observable<Translations> {
    if (!this.dictionaries.has(language)) {
      const request$ = this.http.get<Translations>(appAssetPath(`/assets/i18n/${language}.json`)).pipe(
        catchError(error => {
          // Do not cache a failed request: a later lookup may retry.
          this.dictionaries.delete(language);
          console.error(`Unable to load translations for ${language}`, error);
          return of({});
        }),
        shareReplay({ bufferSize: 1, refCount: false })
      );
      this.dictionaries.set(language, request$);
    }
    return this.dictionaries.get(language)!;
  }

  private lookup(dictionary: Translations, key: string): string | undefined {
    let value: unknown = dictionary;
    for (const segment of key.split('.')) {
      if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined;
      value = (value as Record<string, unknown>)[segment];
    }
    return typeof value === 'string' ? value : undefined;
  }

  private interpolate(value: string, params: Record<string, string | number>): string {
    return value.replace(/\{([a-zA-Z][\w]*)\}/g, (match, name: string) =>
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
    );
  }
}
