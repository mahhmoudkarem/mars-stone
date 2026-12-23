import { StoneZoom } from '../../shared/stone-zoom/stone-zoom';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n';
import { DETAILS, PRODUCTS, SPEC_LABELS } from '../../core/data';
import { whatsapp } from '../../core/data';

@Component({
  selector: 'app-product-details',
  imports: [StoneZoom, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  protected i18n = inject(I18n);
  protected details = DETAILS;
  protected specLabels = SPEC_LABELS;
  readonly slug = input.required<string>();
  protected product = computed(() => PRODUCTS.find((p) => p.slug === this.slug()));
  protected chat = computed(() => {
    const p = this.product();
    return whatsapp(p ? this.i18n.t(`عايز أستفسر عن ${p.name.ar}`, `I am asking about ${p.name.en}`) : '');
  });
}
