import { Reveal } from '../../shared/reveal';
import { Component, inject } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { I18n } from '../../core/i18n';

@Component({
  selector: 'app-about',
  imports: [Reveal, PageHeader],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected i18n = inject(I18n);
  protected items = [
    { title: { ar: 'رؤيتنا', en: 'Vision' }, body: { ar: 'أن نكون اسماً موثوقاً في الحجر الطبيعي.', en: 'To be a trusted name for natural stone.' } },
    { title: { ar: 'رسالتنا', en: 'Mission' }, body: { ar: 'نختار الخامة الجيدة، نقصّها بدقة، ونسلّمها في موعدها.', en: 'Select good stone, cut it precisely and deliver on time.' } },
    { title: { ar: 'قيمنا', en: 'Values' }, body: { ar: 'الجودة، الدقة، الالتزام، الشفافية.', en: 'Quality, precision, commitment, transparency.' } },
  ];
}
