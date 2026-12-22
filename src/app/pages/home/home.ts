import { Reveal } from '../../shared/reveal';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProjectCard } from '../../shared/project-card/project-card';
import { I18n } from '../../core/i18n';
import { PRODUCTS } from '../../core/data';
import { PROJECTS } from '../../core/data';

@Component({
  selector: 'app-home',
  imports: [Reveal, RouterLink, ProductCard, ProjectCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected i18n = inject(I18n);
  // free photo (Unsplash License, by Puscas Adryan); falls back to the local image
  protected heroPhoto = signal('https://images.unsplash.com/photo-1769326541248-5e09a8ace25b?fm=jpg&q=75&w=2000&auto=format&fit=crop');
  protected materials = PRODUCTS;
  protected products = PRODUCTS.filter((p) => ['carrara', 'galala', 'black-aswan', 'onyx'].includes(p.slug));
  protected projects = PROJECTS.slice(0, 3);
  protected features = [
    { ar: 'مصنعنا الخاص', en: 'Own Factory', icon: 'M3 21V9l6 4V9l6 4V4h4l2 17zM7 17h2m4 0h2' },
    { ar: 'مخزون كبير', en: 'Large Stock', icon: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5' },
    { ar: 'جودة ثابتة', en: 'Consistent Quality', icon: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6' },
    { ar: 'توريد منتظم', en: 'Reliable Supply', icon: 'M2 6h12v10H2zM14 10h4l4 4v2h-8M6 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z' },
  ];
  protected tiles = [
    { ar: 'ألواح', en: 'Slabs', path: '/products', image: 'images/home/slabs.jpg' },
    { ar: 'بلاط', en: 'Tiles', path: '/products', image: 'images/home/tiles.jpg' },
    { ar: 'أسطح مطابخ', en: 'Countertops', path: '/products', image: 'images/home/countertops.jpg' },
    { ar: 'مشروعات', en: 'Projects', path: '/projects', image: 'images/home/projects.jpg' },
  ];
}
