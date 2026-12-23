import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { ProductCard } from '../../shared/product-card/product-card';
import { I18n } from '../../core/i18n';
import { PRODUCTS } from '../../core/data';
import { CATEGORIES, COLORS } from '../../core/data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink, Reveal, PageHeader, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  protected i18n = inject(I18n);
  protected filters = [{ id: 'all', name: { ar: 'الكل', en: 'All' } }, ...CATEGORIES];
  readonly category = input<string>();
  protected active = linkedSignal(() => this.category() ?? 'all');
  protected colors = COLORS;
  protected color = signal('all');
  protected visible = computed(() =>
    PRODUCTS.filter((x) => (this.active() === 'all' || x.category === this.active()) && (this.color() === 'all' || x.color === this.color())));
}
