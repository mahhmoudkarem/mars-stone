// Edit products and projects here. Images live in public/images (same file names).
import { Text } from './i18n';

export interface Product { slug: string; category: string; color: string; name: Text; description: Text; image: string; specs?: (number | null)[] }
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

export const CATEGORIES: { id: string; name: Text; image: string }[] = [
  { id: 'marble', name: { ar: 'رخام مصري', en: 'Egyptian Marble' }, image: 'images/products/galala-cream.jpg' },
  { id: 'granite', name: { ar: 'جرانيت مصري', en: 'Egyptian Granite' }, image: 'images/products/red-aswan.jpg' },
  { id: 'imported', name: { ar: 'مستوردات', en: 'Imported' }, image: 'images/products/turkish-carrara.jpg' },
];

// Order of the values in Product.specs
export const SPEC_LABELS: Text[] = [
  { ar: 'امتصاص المياه (%)', en: 'Water absorption (%)' },
  { ar: 'معامل الكسر (psi)', en: 'Modulus of rupture (psi)' },
  { ar: 'مقاومة الضغط (psi)', en: 'Compressive strength (psi)' },
  { ar: 'مقاومة الانحناء (psi)', en: 'Flexural strength (psi)' },
  { ar: 'مقاومة التآكل (Ha)', en: 'Abrasion resistance (Ha)' },
  { ar: 'الكثافة (كجم/م³)', en: 'Density (kg/m³)' },
];

const forms = { label: { ar: 'متوفر', en: 'Forms' }, value: { ar: 'ألواح وبلاطات وبلوكات، ومقاسات وسُمك حسب الطلب', en: 'Slabs, tiles and blocks, cut to any size and thickness' } };
const features = { label: { ar: 'المميزات', en: 'Features' }, value: { ar: 'يتحمل الاستخدام والضغط، سهل التنظيف، مقاوم للحرارة والرطوبة', en: 'Wear and pressure resistant, easy to clean, heat and humidity resistant' } };
const info = (origin: Text, finishes: Text, uses: Text) => [
  { label: { ar: 'المنشأ', en: 'Origin' }, value: origin },
  { label: { ar: 'التشطيبات', en: 'Finishes' }, value: finishes },
  { label: { ar: 'الاستخدامات', en: 'Uses' }, value: uses },
  forms,
  features,
];

export const DETAILS: Record<string, { label: Text; value: Text }[]> = {
  marble: info(
    { ar: 'محاجر مصرية', en: 'Egyptian quarries' },
    { ar: 'لامع، بدون تلميع، مفرّش، حراري، مكسّر، مطفي، ترمبلة، بوش هامر، أسيد', en: 'Polished, unpolished, brushed, flamed, split face, honed, tumbled, bush hammered, acid' },
    { ar: 'الأرضيات والحوائط والسلالم، داخلي وخارجي', en: 'Floors, walls and stairs, indoors and out' },
  ),
  granite: info(
    { ar: 'محاجر مصرية', en: 'Egyptian quarries' },
    { ar: 'لامع، رمل، حراري', en: 'Polished, sandblasted, flamed' },
    { ar: 'أسطح المطابخ، السلالم، الأرضيات، اللاندسكيب، الأرصفة، التصميم الداخلي والخارجي', en: 'Kitchen counters, stairs, flooring, landscaping, paving, interior and exterior design' },
  ),
  imported: [{ label: { ar: 'المنشأ', en: 'Origin' }, value: { ar: 'تركيا', en: 'Turkey' } }],
};

export const COLORS: { id: string; hex: string; name: Text }[] = [
  { id: 'white', hex: '#f1efea', name: { ar: 'أبيض', en: 'White' } },
  { id: 'beige', hex: '#d9c3a0', name: { ar: 'بيج', en: 'Beige' } },
  { id: 'yellow', hex: '#d9a75f', name: { ar: 'عسلي', en: 'Honey' } },
  { id: 'brown', hex: '#8a684b', name: { ar: 'بني', en: 'Brown' } },
  { id: 'grey', hex: '#8f8e8b', name: { ar: 'رمادي', en: 'Grey' } },
  { id: 'black', hex: '#141416', name: { ar: 'أسود', en: 'Black' } },
  { id: 'red', hex: '#8d4a3e', name: { ar: 'أحمر', en: 'Red' } },
  { id: 'pink', hex: '#c9a296', name: { ar: 'وردي', en: 'Pink' } },
  { id: 'green', hex: '#59685a', name: { ar: 'أخضر', en: 'Green' } },
];

export const PRODUCTS: Product[] = [
  { slug: 'cleopatra', category: 'marble', color: 'beige', name: { ar: 'كليوباترا', en: 'Cleopatra' }, image: 'images/products/cleopatra.jpg',
    description: { ar: 'بيج فاتح بعروق صفراء، من عائلة الرخام الصني وأفتح أنواعها.', en: 'Light beige with yellow veins; the brightest member of the sunny family.' }, specs: [0.29, 2000, 13300, 1600, 26.4, 2618] },
  { slug: 'filetto', category: 'marble', color: 'beige', name: { ar: 'فيليتو', en: 'Filetto' }, image: 'images/products/filetto.jpg',
    description: { ar: 'بيج بخطوط بنية، واختيار اقتصادي.', en: 'Beige with brown stripes; an affordable choice.' }, specs: [0.29, 2000, 20200, 1600, 33.9, 2662] },
  { slug: 'galala-cream', category: 'marble', color: 'beige', name: { ar: 'جلالة كريم', en: 'Galala Cream' }, image: 'images/products/galala-cream.jpg',
    description: { ar: 'بيج، أصلب من الجلالة إكسترا فيقبل كل أنواع التشطيب.', en: 'Beige and harder than Galala Extra, so it takes any finish.' }, specs: [0.17, 1800, 17600, 1250, 31.6, 2675] },
  { slug: 'galala-extra', category: 'marble', color: 'beige', name: { ar: 'جلالة إكسترا', en: 'Galala Extra' }, image: 'images/products/galala-extra.jpg',
    description: { ar: 'بيج فاتح من محاجر جبل الجلالة، من أشهر أنواع الرخام المصري وبديل أوفر للمستورد الإسباني والتركي.', en: 'Light beige from Galala mountain; one of the best-known Egyptian marbles and a cheaper alternative to Spanish and Turkish stone.' }, specs: [0.17, 1800, 17600, 1250, 31.6, 2675] },
  { slug: 'new-katrina', category: 'marble', color: 'brown', name: { ar: 'نيو كاترينا', en: 'New Katrina' }, image: 'images/products/new-katrina.jpg',
    description: { ar: 'بني بخطوط بنية وبيج، متعدد الاستخدامات داخلياً وخارجياً.', en: 'Brown with brown and beige stripes; versatile indoors and out.' }, specs: [0.05, 2000, 20200, 2300, 33.9, 2662] },
  { slug: 'khatmia', category: 'marble', color: 'brown', name: { ar: 'ختمية', en: 'Khatmia' }, image: 'images/products/khatmia.jpg',
    description: { ar: 'مزيج من درجات البني والبيج، مناسب للداخل والخارج.', en: 'A blend of brown and beige shades, for indoor and outdoor use.' }, specs: [1.31, 1600, 15600, 1400, 26.5, 2567] },
  { slug: 'melly-grey-dark', category: 'marble', color: 'grey', name: { ar: 'ملي جراي غامق', en: 'Melly Grey Dark' }, image: 'images/products/melly-grey-dark.jpg',
    description: { ar: 'رمادي غامق، من الخامات النادرة.', en: 'Dark grey; one of the rarer materials.' }, specs: [0.05, 2000, 20200, 2300, 33.9, 2662] },
  { slug: 'melly-grey-fossil', category: 'marble', color: 'grey', name: { ar: 'ملي جراي فوسيل', en: 'Melly Grey Fossil' }, image: 'images/products/melly-grey-fossil.jpg',
    description: { ar: 'رمادي فاتح بحفريات صغيرة رمادية غامقة.', en: 'Light grey with small dark grey fossils.' }, specs: [0.05, 2000, 20200, 2300, 33.9, 2662] },
  { slug: 'samaha', category: 'marble', color: 'beige', name: { ar: 'سماحة', en: 'Samaha' }, image: 'images/products/samaha.jpg',
    description: { ar: 'رخام بيج للأرضيات والحوائط والسلالم.', en: 'Beige marble for floors, walls and stairs.' }, specs: [0.29, 2000, 20200, 1600, 33.9, 2662] },
  { slug: 'sinai-pearl', category: 'marble', color: 'beige', name: { ar: 'سينا بيرل (تريستا)', en: 'Sinai Pearl (Triesta)' }, image: 'images/products/sinai-pearl.jpg',
    description: { ar: 'متوفر بالبيج والرمادي والأسود، وبيتميز بنقشة شبه جلد النمر. معروف كمان باسم تريستا.', en: 'Available in beige, grey or black with a distinctive tiger-skin pattern; also known as Triesta.' }, specs: [0.05, 2000, 20200, 2300, 33.9, 2662] },
  { slug: 'sunny-light', category: 'marble', color: 'beige', name: { ar: 'صني فاتح', en: 'Sunny Light' }, image: 'images/products/sunny-light.jpg',
    description: { ar: 'بيج فاتح، أفتح أنواع عائلة الصني.', en: 'Light beige, the brightest sunny type.' }, specs: [0.29, 2000, 13300, 1600, 26.4, 2618] },
  { slug: 'sunny-medium', category: 'marble', color: 'beige', name: { ar: 'صني وسط', en: 'Sunny Medium' }, image: 'images/products/sunny-medium.jpg',
    description: { ar: 'بيج مائل للأصفر، الدرجة المتوسطة في عائلة الصني.', en: 'Beige with a yellow tint; the middle sunny shade.' }, specs: [0.29, 2000, 13300, 1600, 26.4, 2618] },
  { slug: 'sunny-dark', category: 'marble', color: 'beige', name: { ar: 'صني غامق', en: 'Sunny Dark' }, image: 'images/products/sunny-dark.jpg',
    description: { ar: 'بيج غامق، من أنواع عائلة الصني.', en: 'Dark beige, part of the sunny family.' }, specs: [0.29, 2000, 13300, 1600, 26.4, 2618] },
  { slug: 'sunny-menia', category: 'marble', color: 'beige', name: { ar: 'صني المنيا', en: 'Sunny Menia' }, image: 'images/products/sunny-menia.jpg',
    description: { ar: 'بيج من محاجر المنيا، من نفس بلوك سيلفيا المنيا لكن بقص عكس العرق. اقتصادي ومتعدد الاستخدامات.', en: 'Beige from El-Menia; the same block as Silvia Menia but cross-cut. Affordable and versatile.' }, specs: [0.29, 2000, 13300, 1600, 26.4, 2618] },
  { slug: 'zafarana', category: 'marble', color: 'beige', name: { ar: 'زعفرانة', en: 'Zafarana' }, image: 'images/products/zafarana.jpg',
    description: { ar: 'بيج بعروق حمراء، مناسب للداخل والخارج.', en: 'Beige with red veins, for indoor and outdoor use.' }, specs: [0.026, 2000, 20200, 1600, 33.9, 2662] },
  { slug: 'black-aswan', category: 'granite', color: 'black', name: { ar: 'أسود أسوان', en: 'Black Aswan' }, image: 'images/products/black-aswan.jpg',
    description: { ar: 'أسود عميق. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Deep black. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.03, 4500, 29600, 4700, 51.9, 2854] },
  { slug: 'gandola', category: 'granite', color: 'grey', name: { ar: 'جندولا', en: 'Gandola' }, image: 'images/products/gandola.jpg',
    description: { ar: 'رمادي محبب. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Speckled grey. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.09, 2300, 21500, 2400, 45.5, 2634] },
  { slug: 'grey-el-sherka', category: 'granite', color: 'grey', name: { ar: 'رمادي الشركة', en: 'Grey El Sherka' }, image: 'images/products/grey-el-sherka.jpg',
    description: { ar: 'رمادي هادئ. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Soft grey. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.12, 2600, 21300, 2000, 38.1, 2627] },
  { slug: 'halayeb', category: 'granite', color: 'pink', name: { ar: 'حلايب', en: 'Halayeb' }, image: 'images/products/halayeb.jpg',
    description: { ar: 'وردي رمادي. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Pink grey. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.28, 2500, 26100, 2300, 48.6, 2659] },
  { slug: 'new-halayeb', category: 'granite', color: 'pink', name: { ar: 'نيو حلايب', en: 'New Halayeb' }, image: 'images/products/new-halayeb.jpg',
    description: { ar: 'وردي رمادي فاتح. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Light pink grey. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.28, 2500, 26100, 2300, 48.6, 2659] },
  { slug: 'red-aswan', category: 'granite', color: 'red', name: { ar: 'أحمر أسوان', en: 'Red Aswan' }, image: 'images/products/red-aswan.jpg',
    description: { ar: 'أحمر أسواني. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Aswan red. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.08, 2300, 21500, null, 43.5, 2634] },
  { slug: 'red-forsan', category: 'granite', color: 'red', name: { ar: 'أحمر فرسان', en: 'Red Forsan' }, image: 'images/products/red-forsan.jpg',
    description: { ar: 'أحمر غني. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Rich red. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.13, 2000, 20300, 1900, 43.8, 2621] },
  { slug: 'red-royal', category: 'granite', color: 'red', name: { ar: 'رويال أحمر', en: 'Red Royal' }, image: 'images/products/red-royal.jpg',
    description: { ar: 'أحمر ملكي. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Royal red. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.13, 2000, 20300, 1900, 43.8, 2621] },
  { slug: 'rosa-el-nasr', category: 'granite', color: 'pink', name: { ar: 'روزا النصر', en: 'Rosa El Nasr' }, image: 'images/products/rosa-el-nasr.jpg',
    description: { ar: 'وردي دافئ. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Warm rose. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.09, 2300, 23700, 2200, 45.2, 2616] },
  { slug: 'rosa-hodi', category: 'granite', color: 'pink', name: { ar: 'روزا هودي', en: 'Rosa Hodi' }, image: 'images/products/rosa-hodi.jpg',
    description: { ar: 'وردي فاتح. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Light rose. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.09, 2400, 21700, 2100, 39.6, 2638] },
  { slug: 'verdi', category: 'granite', color: 'green', name: { ar: 'فيردي', en: 'Verdi' }, image: 'images/products/verdi.jpg',
    description: { ar: 'أخضر. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Green. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.08, 2400, 24800, 2200, 40.6, 2649] },
  { slug: 'white-safaga', category: 'granite', color: 'white', name: { ar: 'أبيض سفاجا', en: 'White Safaga' }, image: 'images/products/white-safaga.jpg',
    description: { ar: 'أبيض محبب. للأسطح والسلالم والأرضيات داخلياً وخارجياً، بتشطيب لامع أو رملي أو ملهب.', en: 'Speckled white. For worktops, stairs and floors indoors or out; polished, sandblasted or flamed.' }, specs: [0.12, 2600, 21300, 2000, 38.1, 2627] },
  { slug: 'beige-burdur', category: 'imported', color: 'beige', name: { ar: 'بيج بوردور', en: 'Burdur Beige' }, image: 'images/products/beige-burdur.jpg',
    description: { ar: 'بيج تركي ناعم. خامة مستوردة للتشطيبات المميزة.', en: 'Soft Turkish beige. An imported material for distinctive finishes.' } },
  { slug: 'limra', category: 'imported', color: 'beige', name: { ar: 'ليمرا', en: 'Limra' }, image: 'images/products/limra.jpg',
    description: { ar: 'حجر كريمي فاتح. خامة مستوردة للتشطيبات المميزة.', en: 'Light cream stone. An imported material for distinctive finishes.' } },
  { slug: 'milas-new-york', category: 'imported', color: 'white', name: { ar: 'ميلاس نيويورك', en: 'Milas New York' }, image: 'images/products/milas-new-york.jpg',
    description: { ar: 'أبيض بخطوط رمادية. خامة مستوردة للتشطيبات المميزة.', en: 'White with grey lines. An imported material for distinctive finishes.' } },
  { slug: 'mugla-white', category: 'imported', color: 'white', name: { ar: 'موغلا أبيض', en: 'Mugla White' }, image: 'images/products/mugla-white.jpg',
    description: { ar: 'أبيض صافي. خامة مستوردة للتشطيبات المميزة.', en: 'Clean white. An imported material for distinctive finishes.' } },
  { slug: 'onyx', category: 'imported', color: 'yellow', name: { ar: 'أونيكس', en: 'Onyx' }, image: 'images/products/onyx.jpg',
    description: { ar: 'حجر نصف شفاف للإضاءة. خامة مستوردة للتشطيبات المميزة.', en: 'Translucent stone for backlighting. An imported material for distinctive finishes.' } },
  { slug: 'travertine', category: 'imported', color: 'beige', name: { ar: 'ترافرتين', en: 'Travertine' }, image: 'images/products/travertine.jpg',
    description: { ar: 'بيج بملمس طبيعي. خامة مستوردة للتشطيبات المميزة.', en: 'Natural textured beige. An imported material for distinctive finishes.' } },
  { slug: 'tundra-grey', category: 'imported', color: 'grey', name: { ar: 'تندرا جراي', en: 'Tundra Grey' }, image: 'images/products/tundra-grey.jpg',
    description: { ar: 'رمادي ناعم. خامة مستوردة للتشطيبات المميزة.', en: 'Smooth grey. An imported material for distinctive finishes.' } },
  { slug: 'turkish-carrara', category: 'imported', color: 'white', name: { ar: 'كرارة تركي', en: 'Turkish Carrara' }, image: 'images/products/turkish-carrara.jpg',
    description: { ar: 'أبيض بعروق رمادية. خامة مستوردة للتشطيبات المميزة.', en: 'White with grey veins. An imported material for distinctive finishes.' } },
];

// Empty until the client sends photos of real finishing work. Put the files in public/images/projects and add:
// { slug: 'villa', category: 'villas', title: { ar: '', en: '' }, description: { ar: '', en: '' }, images: ['images/projects/villa-1.jpg'] }
export const PROJECTS: Project[] = [];
