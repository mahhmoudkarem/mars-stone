import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18n } from '../../core/i18n';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  host: { class: 'contents', '(window:scroll)': 'onScroll()' },
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected i18n = inject(I18n);
  protected open = signal(false);
  protected scrolled = signal(false);

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  protected links = [
    { path: '/', ar: 'الرئيسية', en: 'Home' },
    { path: '/about', ar: 'من نحن', en: 'About Us' },
    { path: '/products', ar: 'المنتجات', en: 'Materials' },
    { path: '/visualizer', ar: 'جرّب الخامة', en: 'Visualizer' },
    { path: '/factory', ar: 'المصنع', en: 'Factory' },
    { path: '/projects', ar: 'سابقة الأعمال', en: 'Projects' },
    { path: '/contact', ar: 'تواصل معنا', en: 'Contact' },
  ];
}
