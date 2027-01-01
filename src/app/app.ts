import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { seoFor } from './core/seo';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    inject(Router).events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed()).subscribe((e) => {
      const seo = seoFor(e.urlAfterRedirects);
      title.setTitle(seo.title);
      meta.updateTag({ name: 'description', content: seo.description });
      meta.updateTag({ name: 'robots', content: seo.index ? 'index, follow' : 'noindex' });
      meta.updateTag({ property: 'og:title', content: seo.title });
      meta.updateTag({ property: 'og:description', content: seo.description });
    });
  }
}
