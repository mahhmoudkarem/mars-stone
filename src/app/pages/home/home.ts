import { PharaohDivider } from '../../shared/pharaoh-divider/pharaoh-divider';
import { CATEGORIES } from '../../core/data';
import { Reveal } from '../../shared/reveal';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../shared/product-card/product-card';
import { I18n } from '../../core/i18n';
import { PRODUCTS } from '../../core/data';
import { PROJECT_PHOTOS } from '../../core/photos';

@Component({
  selector: 'app-home',
  imports: [PharaohDivider, Reveal, RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected i18n = inject(I18n);
  protected categories = CATEGORIES;
  protected products = PRODUCTS.filter((p) => ['taj-mahal', 'black-galaxy', 'calacatta', 'van-gogh'].includes(p.slug));
  protected projects = ['38', '28', '18', '56', '3', '63'].map((n) => PROJECT_PHOTOS.find((p) => p.src.endsWith(`/g-${n}.jpg`))!);
  protected features = [
    { ar: 'مصنعنا الخاص', en: 'Own Factory', icon: 'M3 21V9l6 4V9l6 4V4h4l2 17zM7 17h2m4 0h2' },
    { ar: 'مخزون كبير', en: 'Large Stock', icon: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5' },
    { ar: 'جودة ثابتة', en: 'Consistent Quality', icon: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6' },
    { ar: 'توريد منتظم', en: 'Reliable Supply', icon: 'M2 6h12v10H2zM14 10h4l4 4v2h-8M6 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z' },
  ];
  protected heritage = [
    { title: { ar: 'جرانيت أسوان', en: 'Aswan Granite' }, body: { ar: 'غرفة الملك في الهرم الأكبر مبطنة بالجرانيت المنقول من أسوان.', en: "The King's Chamber of the Great Pyramid is lined with granite brought from Aswan." } },
    { title: { ar: 'المسلة الناقصة', en: 'The Unfinished Obelisk' }, body: { ar: 'ما زالت راقدة في محجرها بأسوان، شاهدة على طريقة المصريين في قطع الحجر والجرانيت.', en: 'Still lying in its Aswan quarry, it shows how the Egyptians cut stone and granite.' } },
    { title: { ar: 'الألباستر المصري', en: 'Egyptian Alabaster' }, body: { ar: 'استُخرج من محاجر حتنوب وصُنعت منه الأواني والتوابيت.', en: 'Quarried at Hatnub and carved into vessels and sarcophagi.' } },
  ];
  protected steps = [
    { ar: 'اختيار البلوك من المحجر', en: 'Choosing the block' },
    { ar: 'القص بالمقاسات المطلوبة', en: 'Cutting to size' },
    { ar: 'الجلي والتلميع', en: 'Polishing' },
    { ar: 'التوريد والتركيب', en: 'Delivery and installation' },
  ];
  protected uses = [
    { ar: 'الأرضيات', en: 'Floors', icon: 'M4 40h40M8 40l8-20h16l8 20M16 20l-2 20M32 20l2 20M11 32h26' },
    { ar: 'السلالم', en: 'Stairs', icon: 'M4 42h10v-9h10v-9h10v-9h10V6' },
    { ar: 'المطابخ', en: 'Kitchens', icon: 'M4 20h40M8 20v22h32V20M24 20v22M16 20V8h8v4' },
    { ar: 'الواجهات', en: 'Facades', icon: 'M8 42V8h32v34M4 42h40M15 15h6v6h-6zM27 15h6v6h-6zM20 42V30h8v12' },
  ];
}
