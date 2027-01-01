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
  protected intro = [
    { ar: 'تُعد MARS STONE شركة متخصصة في توريد وتجهيز وتركيب الرخام والجرانيت والأحجار الطبيعية، وتقديم حلول متكاملة لأعمال الحجر الطبيعي بما يتناسب مع متطلبات المشروعات السكنية والتجارية والإدارية ومشروعات المقاولات.', en: 'MARS STONE specialises in supplying, processing and installing marble, granite and natural stone, with complete natural stone solutions for residential, commercial, administrative and contracting projects.' },
    { ar: 'نعمل على توفير مجموعة متنوعة من الخامات المحلية والمستوردة، ونقدم خدماتنا لشركات التطوير العقاري والمقاولات والمكاتب الهندسية والعملاء، إلى جانب نشاط التصدير للأسواق الخارجية.', en: 'We offer a wide range of local and imported materials to real estate developers, contractors, engineering offices and individual clients, and we export to foreign markets.' },
    { ar: 'تمتلك MARS STONE خبرة عملية وسابقة أعمال في مجال تصدير الرخام والجرانيت، إلى جانب خبرتها في التعامل مع أعمال التوريد والتجهيز والتركيب، بما يعكس قدرتها على تلبية متطلبات العملاء والأسواق المختلفة.', en: 'MARS STONE has hands-on experience and a track record in exporting marble and granite, as well as in supply, processing and installation, reflecting its ability to meet the needs of different clients and markets.' },
    { ar: 'نؤمن بأن نجاح أي مشروع يبدأ من اختيار الخامة المناسبة، ويكتمل بالتنفيذ الدقيق والالتزام بالتفاصيل والمواعيد. ولذلك نحرص على تقديم خدمات تجمع بين جودة المواد، والاهتمام بالتفاصيل، والتواصل الواضح مع عملائنا في جميع مراحل العمل.', en: 'We believe a successful project starts with the right material and is completed by precise execution and respect for details and deadlines. That is why we combine quality materials, attention to detail and clear communication at every stage.' },
    { ar: 'في MARS STONE، نسعى إلى بناء علاقات عمل طويلة الأمد تقوم على الثقة والاحترافية وتقديم قيمة حقيقية في كل مشروع، سواء داخل السوق المصري أو في الأسواق الخارجية.', en: 'At MARS STONE we aim to build long-term working relationships based on trust and professionalism, delivering real value in every project, in Egypt and abroad.' },
  ];
  protected goals = [
    { title: { ar: 'رؤيتنا', en: 'Our Vision' }, body: { ar: 'أن نكون من الأسماء الموثوقة والرائدة في مجال توريد وتجهيز وتركيب وتصدير الرخام والجرانيت، وأن نوسع حضورنا في السوق المصري والأسواق العالمية، ونساهم في تنفيذ مشروعات تتميز بالجودة والدقة والجمال، مع بناء علاقات مستدامة مع عملائنا وشركائنا.', en: 'To be a trusted, leading name in supplying, processing, installing and exporting marble and granite, to grow our presence in Egypt and worldwide, and to help deliver projects marked by quality, precision and beauty, while building lasting relationships with our clients and partners.' } },
    { title: { ar: 'رسالتنا', en: 'Our Mission' }, body: { ar: 'تقديم حلول متكاملة في مجال الرخام والجرانيت، من خلال توفير خامات متنوعة، والاهتمام بجودة التجهيز ودقة التنفيذ، وتقديم خدمات التوريد والتركيب والتصدير وفق متطلبات كل عميل ومشروع، مع الالتزام بالمواصفات والجودة والمواعيد المتفق عليها.', en: 'To provide complete marble and granite solutions: varied materials, quality processing and precise execution, with supply, installation and export services tailored to each client and project, honouring the agreed specifications, quality and deadlines.' } },
  ];
  protected values = [
    { title: { ar: 'الجودة', en: 'Quality' }, body: { ar: 'الاهتمام باختيار الخامات المناسبة والحفاظ على جودة التجهيز والتنفيذ.', en: 'Choosing the right materials and keeping processing and execution to a high standard.' } },
    { title: { ar: 'الدقة', en: 'Precision' }, body: { ar: 'الاهتمام بأدق التفاصيل في مراحل التجهيز والقياس والتركيب.', en: 'Care for the finest details in processing, measuring and installation.' } },
    { title: { ar: 'الالتزام', en: 'Commitment' }, body: { ar: 'احترام الاتفاقات والمواعيد ومتطلبات كل مشروع وكل عميل.', en: 'Honouring agreements, deadlines and the requirements of every project and client.' } },
    { title: { ar: 'الشفافية', en: 'Transparency' }, body: { ar: 'وضوح التعامل والتواصل مع العملاء في جميع مراحل العمل.', en: 'Clear dealings and communication with clients at every stage.' } },
    { title: { ar: 'الشراكة', en: 'Partnership' }, body: { ar: 'بناء علاقات طويلة الأمد مع عملائنا وشركائنا قائمة على الثقة والمصداقية.', en: 'Long-term relationships with clients and partners built on trust and credibility.' } },
  ];
}
