import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n';
import { CATEGORIES, COMPANY, PRODUCTS, thumb } from '../../core/data';

@Component({
  selector: 'app-catalog',
  imports: [],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {
  protected i18n = inject(I18n);
  protected company = COMPANY;
  protected thumb = thumb;
  protected groups = CATEGORIES.map((c) => ({ ...c, items: PRODUCTS.filter((p) => p.category === c.id) }));

  protected print(): void {
    window.print();
  }
}
