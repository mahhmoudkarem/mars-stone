import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { ProductCard } from '../../shared/product-card/product-card';
import { I18n } from '../../core/i18n';
import { PRODUCTS } from '../../core/data';
import { CATEGORIES } from '../../core/data';

@Component({
  selector: 'app-products',
  imports: [Reveal, PageHeader, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  protected i18n = inject(I18n);
  protected filters = [{ id: 'all', name: { ar: 'الكل', en: 'All' } }, ...CATEGORIES];
  protected active = signal('all');
  protected visible = computed(() => PRODUCTS.filter((x) => this.active() === 'all' || x.category === this.active()));
}
