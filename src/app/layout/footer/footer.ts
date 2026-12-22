import { Component, computed, inject } from '@angular/core';
import { I18n } from '../../core/i18n';
import { COMPANY } from '../../core/data';
import { whatsapp } from '../../core/data';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected i18n = inject(I18n);
  protected company = COMPANY;
  protected year = new Date().getFullYear();
  protected chat = computed(() => whatsapp(this.i18n.t('السلام عليكم، عايز أستفسر عن منتجاتكم.', 'Hello, I would like to ask about your products.')));
}
