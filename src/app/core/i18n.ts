import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export interface Text { ar: string; en: string }

@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<'ar' | 'en'>(read());

  private document = inject(DOCUMENT);

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.document.documentElement.lang = lang;
      this.document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      try { localStorage.setItem('lang', lang); } catch { /* storage blocked */ }
    });
  }

  t(ar: string, en: string): string {
    return this.lang() === 'ar' ? ar : en;
  }

  pick(text: Text): string {
    return text[this.lang()];
  }

  toggle(): void {
    this.lang.update((l) => (l === 'ar' ? 'en' : 'ar'));
  }
}

function read(): 'ar' | 'en' {
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; }
}
