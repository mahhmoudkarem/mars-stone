import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../shared/page-header/page-header';
import { I18n } from '../../core/i18n';
import { CATEGORIES, COLORS, PRODUCTS, thumb } from '../../core/data';

@Component({
  selector: 'app-visualizer',
  imports: [PageHeader, RouterLink],
  templateUrl: './visualizer.html',
  styleUrl: './visualizer.css',
})
export class Visualizer {
  protected i18n = inject(I18n);
  protected thumb = thumb;
  readonly material = input<string>();
  protected slug = linkedSignal(() => this.material() ?? 'calacatta');
  protected product = computed(() => PRODUCTS.find((p) => p.slug === this.slug()) ?? PRODUCTS[0]);
  protected hex = computed(() => COLORS.find((c) => c.id === this.product().color)?.hex);
  // a missing photo would draw the browser's broken-image icon over the colour fill
  protected hide(e: Event): void {
    (e.target as SVGElement).style.display = 'none';
  }
  protected categories = CATEGORIES;
  protected category = linkedSignal(() => this.product().category);
  protected choices = computed(() => PRODUCTS.filter((p) => p.category === this.category()));
  protected scene = signal('kitchen');
  protected scenes = [
    { id: 'kitchen', ar: 'مطبخ', en: 'Kitchen' },
    { id: 'stairs', ar: 'سلم', en: 'Stairs' },
    { id: 'floor', ar: 'أرضية', en: 'Floor' },
  ];
}
