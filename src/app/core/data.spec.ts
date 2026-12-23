import { CATEGORIES, COLORS, PRODUCTS, PROJECTS, whatsapp } from './data';

describe('data', () => {
  it('has unique slugs and known categories', () => {
    for (const list of [PRODUCTS, PROJECTS]) expect(new Set(list.map((x) => x.slug)).size).toBe(list.length);
    for (const p of PRODUCTS) expect(CATEGORIES.some((c) => c.id === p.category)).toBe(true);
  });
  it('gives every product a filterable colour', () => {
    for (const p of PRODUCTS) expect(COLORS.some((c) => c.id === p.color)).toBe(true);
  });
  it('has six spec values for every Egyptian stone', () => {
    for (const p of PRODUCTS.filter((x) => x.category !== 'imported')) expect(p.specs?.length).toBe(6);
  });
  it('encodes the WhatsApp message', () => {
    expect(whatsapp('a & b')).toBe('https://wa.me/201029529582?text=a%20%26%20b');
  });
});
