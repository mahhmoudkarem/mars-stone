import { seoFor } from './seo';

describe('seoFor', () => {
  it('gives pages and products their own title', () => {
    expect(seoFor('/about').title).toContain('من نحن');
    expect(seoFor('/products/triesta-grey').title).toContain('Triesta Grey');
    expect(seoFor('/products?category=granite').title).toBe(seoFor('/products').title);
  });
  it('keeps unknown pages and the print catalogue out of search', () => {
    expect(seoFor('/catalog').index).toBe(false);
    expect(seoFor('/products/nope').index).toBe(false);
  });
});
