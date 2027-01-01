import { Reveal } from '../../shared/reveal';
import { Component, inject } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { Gallery } from '../../shared/gallery/gallery';
import { I18n } from '../../core/i18n';
import { FACTORY_GROUPS, FACTORY_PHOTOS } from '../../core/photos';

@Component({
  selector: 'app-factory',
  imports: [Reveal, PageHeader, Gallery],
  templateUrl: './factory.html',
  styleUrl: './factory.css',
})
export class Factory {
  protected i18n = inject(I18n);
  protected photos = FACTORY_PHOTOS;
  protected groups = FACTORY_GROUPS;
  protected steps = [
    { image: 'images/factory/g-130.jpg', title: { ar: 'اختيار البلوكات', en: 'Block selection' }, body: { ar: 'نختار البلوكات الخام حسب اللون والعروق وسلامة الرخام والجرانيت.', en: 'Raw blocks are chosen for colour, veining and soundness.' } },
    { image: 'images/factory/g-44.jpg', title: { ar: 'القص', en: 'Cutting' }, body: { ar: 'تقطيع البلوكات إلى ألواح بالمقاسات المطلوبة.', en: 'Blocks are sawn into slabs at the required sizes.' } },
    { image: 'images/factory/g-59.jpg', title: { ar: 'الجلي والتلميع', en: 'Polishing' }, body: { ar: 'تشطيب السطح لامع أو مطفي حسب الطلب.', en: 'Surfaces are finished glossy or matte as requested.' } },
    { image: 'images/factory/g-144.jpg', title: { ar: 'التوريد والتركيب', en: 'Delivery & installation' }, body: { ar: 'توصيل القطع وتركيبها في الموقع.', en: 'Pieces are delivered and installed on site.' } },
  ];
}
