// Edit products and projects here. Images live in public/images (same file names).
import { Text } from './i18n';

export interface Product { slug: string; category: string; name: Text; description: Text; image: string }
export interface Project { slug: string; category: string; title: Text; description: Text; images: string[] }

export const COMPANY = {
  phones: ['01029529582', '01114611155'],
  whatsapp: '201029529582',
  address: { ar: 'شارع الجزائر، المعادي، القاهرة', en: 'Al Gazaer Street, Maadi, Cairo' },
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('شارع الجزائر المعادي'),
  facebook: 'https://www.facebook.com/share/1A768ELjX8/',
  instagram: 'https://www.instagram.com/marsstone23',
};

export const whatsapp = (message: string) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;

export const CATEGORIES: { id: string; name: Text }[] = [
  { id: 'marble', name: { ar: 'رخام', en: 'Marble' } },
  { id: 'granite', name: { ar: 'جرانيت', en: 'Granite' } },
  { id: 'onyx', name: { ar: 'أونيكس', en: 'Onyx' } },
  { id: 'travertine', name: { ar: 'ترافرتين', en: 'Travertine' } },
];

export const PRODUCTS: Product[] = [
  { slug: 'carrara', category: 'marble', name: { ar: 'رخام كرارة', en: 'Carrara Marble' }, image: 'images/products/carrara.jpg',
    description: { ar: 'أبيض بعروق رمادية ناعمة، مناسب للأرضيات والحمامات.', en: 'White with soft grey veins, suited to floors and bathrooms.' } },
  { slug: 'galala', category: 'marble', name: { ar: 'رخام جلالة', en: 'Galala Marble' }, image: 'images/products/galala.jpg',
    description: { ar: 'رخام مصري بيج هادئ، اختيار عملي للأرضيات والسلالم.', en: 'Calm Egyptian beige marble, practical for floors and stairs.' } },
  { slug: 'triesta', category: 'marble', name: { ar: 'رخام تريستا', en: 'Triesta Marble' }, image: 'images/products/triesta.jpg',
    description: { ar: 'بيج مصري بحبيبات واضحة للأرضيات والواجهات.', en: 'Egyptian beige with visible grain for floors and facades.' } },
  { slug: 'sunny', category: 'marble', name: { ar: 'رخام صني', en: 'Sunny Marble' }, image: 'images/products/sunny.jpg',
    description: { ar: 'كريمي فاتح يدي إحساس بالدفء والاتساع.', en: 'Light cream that adds warmth and space.' } },
  { slug: 'black-aswan', category: 'granite', name: { ar: 'جرانيت أسود أسوان', en: 'Black Aswan Granite' }, image: 'images/products/black-aswan.jpg',
    description: { ar: 'صلب ومقاوم، مثالي للمطابخ والسلالم.', en: 'Hard wearing, ideal for kitchens and stairs.' } },
  { slug: 'red-aswan', category: 'granite', name: { ar: 'جرانيت أحمر أسواني', en: 'Red Aswan Granite' }, image: 'images/products/red-aswan.jpg',
    description: { ar: 'جرانيت مصري مميز للمداخل والواجهات.', en: 'Distinctive Egyptian granite for entrances and facades.' } },
  { slug: 'gandola', category: 'granite', name: { ar: 'جرانيت جندولا', en: 'Gandola Granite' }, image: 'images/products/gandola.jpg',
    description: { ar: 'رمادي محبب يتحمل الاستخدام اليومي.', en: 'Speckled grey built for daily use.' } },
  { slug: 'halayeb', category: 'granite', name: { ar: 'جرانيت حلايب', en: 'Halayeb Granite' }, image: 'images/products/halayeb.jpg',
    description: { ar: 'درجات وردية رمادية للأرضيات الخارجية.', en: 'Pink-grey tones for outdoor paving.' } },
  { slug: 'onyx', category: 'onyx', name: { ar: 'أونيكس', en: 'Onyx' }, image: 'images/products/onyx.jpg',
    description: { ar: 'حجر نصف شفاف للديكورات المضيئة.', en: 'Translucent stone for backlit features.' } },
  { slug: 'travertine', category: 'travertine', name: { ar: 'ترافرتين', en: 'Travertine' }, image: 'images/products/travertine.jpg',
    description: { ar: 'ملمس طبيعي دافئ للحوائط والواجهات.', en: 'Warm natural texture for walls and facades.' } },
];

// Sample projects: replace with the company's real work before launch.
export const PROJECTS: Project[] = [
  { slug: 'villa', category: 'villas', title: { ar: 'أرضيات وسلالم فيلا', en: 'Villa floors and stairs' },
    description: { ar: 'وصف مختصر للمشروع: المكان والخامة المستخدمة ونطاق العمل.', en: 'Short project description: location, material and scope of work.' },
    images: ['images/projects/villa-1.jpg', 'images/projects/villa-2.jpg', 'images/projects/villa-3.jpg'] },
  { slug: 'kitchen', category: 'kitchens', title: { ar: 'مطبخ بسطح رخام', en: 'Marble kitchen worktop' },
    description: { ar: 'وصف مختصر للمشروع: المكان والخامة المستخدمة ونطاق العمل.', en: 'Short project description: location, material and scope of work.' },
    images: ['images/projects/kitchen-1.jpg', 'images/projects/kitchen-2.jpg', 'images/projects/kitchen-3.jpg'] },
  { slug: 'facade', category: 'facades', title: { ar: 'واجهة مبنى تجاري', en: 'Commercial facade' },
    description: { ar: 'وصف مختصر للمشروع: المكان والخامة المستخدمة ونطاق العمل.', en: 'Short project description: location, material and scope of work.' },
    images: ['images/projects/facade-1.jpg', 'images/projects/facade-2.jpg', 'images/projects/facade-3.jpg'] },
  { slug: 'reception', category: 'commercial', title: { ar: 'كاونتر استقبال', en: 'Reception counter' },
    description: { ar: 'وصف مختصر للمشروع: المكان والخامة المستخدمة ونطاق العمل.', en: 'Short project description: location, material and scope of work.' },
    images: ['images/projects/reception-1.jpg', 'images/projects/reception-2.jpg', 'images/projects/reception-3.jpg'] },
  { slug: 'stairs', category: 'villas', title: { ar: 'سلم داخلي', en: 'Indoor staircase' },
    description: { ar: 'وصف مختصر للمشروع: المكان والخامة المستخدمة ونطاق العمل.', en: 'Short project description: location, material and scope of work.' },
    images: ['images/projects/stairs-1.jpg', 'images/projects/stairs-2.jpg', 'images/projects/stairs-3.jpg'] },
  { slug: 'bathroom', category: 'kitchens', title: { ar: 'تشطيب حمام', en: 'Bathroom finishing' },
    description: { ar: 'وصف مختصر للمشروع: المكان والخامة المستخدمة ونطاق العمل.', en: 'Short project description: location, material and scope of work.' },
    images: ['images/projects/bathroom-1.jpg', 'images/projects/bathroom-2.jpg', 'images/projects/bathroom-3.jpg'] },
];
