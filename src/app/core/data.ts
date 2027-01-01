// Edit products and projects here. Images live in public/images (same file names).
import { Text } from './i18n';
import { IMPORTED } from './imported';

export interface Product { slug: string; category: string; color: string; name: Text; description: Text; image: string; specs?: (number | null)[] }

/** Small copy of a product photo, for grids. */
export const thumb = (image: string) => image.replace('products/', 'products/thumbs/');

export const COMPANY = {
  phones: ['01029529582', '01114611155'],
  whatsapp: '201029529582',
  email: 'marsstone.eg@gmail.com',
  address: { ar: 'شارع الجزائر، المعادي، القاهرة', en: 'Al Gazaer Street, Maadi, Cairo' },
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('شارع الجزائر المعادي'),
  facebook: 'https://www.facebook.com/share/1A768ELjX8/',
  instagram: 'https://www.instagram.com/marsstone23',
};

export const whatsapp = (message: string) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;

export const CATEGORIES: { id: string; name: Text; image: string }[] = [
  { id: 'marble', name: { ar: 'رخام مصري', en: 'Egyptian Marble' }, image: 'images/factory/g-23-t.jpg' },
  { id: 'granite', name: { ar: 'جرانيت مصري', en: 'Egyptian Granite' }, image: 'images/factory/g-72-t.jpg' },
  { id: 'marble-imported', name: { ar: 'رخام مستورد', en: 'Imported Marble' }, image: 'images/products/calacatta.jpg' },
  { id: 'granite-imported', name: { ar: 'جرانيت مستورد', en: 'Imported Granite' }, image: 'images/products/azul-bahia.jpg' },
  { id: 'quartz-natural', name: { ar: 'كوارتز طبيعي', en: 'Natural Quartz' }, image: 'images/products/taj-mahal.jpg' },
  { id: 'quartz-engineered', name: { ar: 'كوارتز صناعي', en: 'Engineered Quartz' }, image: 'images/products/stonex-quartz.jpg' },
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
  'marble-imported': [
    { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'رخام طبيعي مستورد', en: 'Imported natural marble' } },
    { label: { ar: 'الاستخدامات', en: 'Uses' }, value: { ar: 'الأرضيات والحوائط والسلالم والديكور الداخلي', en: 'Floors, walls, stairs and interior features' } },
    forms,
  ],
  'granite-imported': [
    { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'جرانيت طبيعي مستورد', en: 'Imported natural granite' } },
    { label: { ar: 'الاستخدامات', en: 'Uses' }, value: { ar: 'أسطح المطابخ والسلالم والأرضيات والواجهات', en: 'Kitchen counters, stairs, floors and facades' } },
    forms,
    features,
  ],
  'quartz-natural': [
    { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'كوارتز طبيعي (كوارتزيت)', en: 'Natural quartz (quartzite)' } },
    { label: { ar: 'الاستخدامات', en: 'Uses' }, value: { ar: 'أسطح المطابخ والحوائط المميزة والأرضيات', en: 'Kitchen counters, feature walls and floors' } },
    forms,
  ],
  'quartz-engineered': [
    { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'كوارتز صناعي', en: 'Engineered quartz' } },
    { label: { ar: 'الاستخدامات', en: 'Uses' }, value: { ar: 'أسطح المطابخ والحمامات وأسطح العمل', en: 'Kitchen and bathroom counters and worktops' } },
    { label: { ar: 'العناية', en: 'Care' }, value: { ar: 'سطح غير مسامي سهل التنظيف، ويُفضّل وضع قاعدة تحت الأواني الساخنة', en: 'Non-porous and easy to clean; use a trivet under hot pans' } },
  ],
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
  { id: 'blue', hex: '#3f6491', name: { ar: 'أزرق', en: 'Blue' } },
  { id: 'purple', hex: '#77607e', name: { ar: 'بنفسجي', en: 'Purple' } },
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
  { slug: 'triesta-black', category: 'marble', color: 'black', name: { ar: 'تريستا سوداء', en: 'Triesta Black' }, image: 'images/products/triesta-black.jpg',
    description: { ar: 'رخام مصري أسود غامق بحفريات ونقاط فاتحة صغيرة. يدي فخامة وتباين قوي في الأرضيات والسلالم والحوائط.', en: 'Deep black Egyptian marble flecked with small light fossils; rich contrast for floors, stairs and walls.' } },
  { slug: 'triesta-grey', category: 'marble', color: 'grey', name: { ar: 'تريستا رمادي', en: 'Triesta Grey' }, image: 'images/products/triesta-grey.jpg',
    description: { ar: 'رخام مصري رمادي هادي بعروق فاتحة رفيعة. مناسب للتصميمات العصرية في الأرضيات والحوائط والسلالم.', en: 'Calm grey Egyptian marble with fine light veins; suits modern floors, walls and stairs.' } },
  { slug: 'qusseir-brown', category: 'granite', color: 'brown', name: { ar: 'بني القصير', en: 'Qusseir Brown' }, image: 'images/products/qusseir-brown.jpg',
    description: { ar: 'جرانيت مصري بني بحبيبات سوداء وبيج متقاربة. عملي ومتحمل، للأرضيات والسلالم وأسطح المطابخ والواجهات.', en: 'Brown Egyptian granite with a tight black and beige grain; hard-wearing for floors, stairs, worktops and facades.' } },
  { slug: 'fantastic-white', category: 'granite', color: 'white', name: { ar: 'فانتستيك وايت', en: 'Fantastic White' }, image: 'images/products/fantastic-white.jpg',
    description: { ar: 'جرانيت أبيض بتموجات رمادية ونقاط عنابي مميزة. يفتّح المكان، ومناسب لأسطح المطابخ والحمامات والسلالم.', en: 'White granite with grey movement and burgundy flecks; brightens kitchens, bathrooms and stairs.' } },
  ...IMPORTED,
];
