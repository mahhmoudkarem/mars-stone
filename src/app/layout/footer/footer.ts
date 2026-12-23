import { RouterLink } from '@angular/router';
import { Component, computed, inject } from '@angular/core';
import { I18n } from '../../core/i18n';
import { COMPANY } from '../../core/data';
import { whatsapp } from '../../core/data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, ],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected i18n = inject(I18n);
  protected company = COMPANY;
  protected year = new Date().getFullYear();
  protected chat = computed(() => whatsapp(this.i18n.t('السلام عليكم، عايز أستفسر عن منتجاتكم.', 'Hello, I would like to ask about your products.')));

  protected links = [
    { path: '/about', ar: 'من نحن', en: 'About Us' },
    { path: '/products', ar: 'المنتجات', en: 'Materials' },
    { path: '/projects', ar: 'سابقة الأعمال', en: 'Projects' },
    { path: '/factory', ar: 'المصنع', en: 'Factory' },
    { path: '/quote', ar: 'اطلب عرض سعر', en: 'Request a Quote' },
  ];

  protected format(phone: string): string {
    return phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3');
  }
}
