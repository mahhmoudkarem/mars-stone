import { CATEGORIES, COLORS, DETAILS, PRODUCTS, whatsapp } from './data';

// no lab sheet from the client for these yet
const NO_LAB_DATA = ['triesta-black', 'triesta-grey', 'qusseir-brown', 'fantastic-white'];

describe('data', () => {
  it('has unique slugs and known categories', () => {
    expect(new Set(PRODUCTS.map((x) => x.slug)).size).toBe(PRODUCTS.length);
    for (const p of PRODUCTS) expect(CATEGORIES.some((c) => c.id === p.category)).toBe(true);
  });
  it('gives every product a filterable colour', () => {
    for (const p of PRODUCTS) expect(COLORS.some((c) => c.id === p.color)).toBe(true);
  });
  it('has six spec values for every Egyptian stone', () => {
    for (const p of PRODUCTS.filter((x) => (x.category === 'marble' || x.category === 'granite') && !NO_LAB_DATA.includes(x.slug))) expect(p.specs?.length).toBe(6);
  });
  it('fills all six categories and gives every product details', () => {
    for (const c of CATEGORIES) expect(PRODUCTS.some((p) => p.category === c.id)).toBe(true);
    for (const p of PRODUCTS) expect(DETAILS[p.category]).toBeTruthy();
  });
  it('encodes the WhatsApp message', () => {
    expect(whatsapp('a & b')).toBe('https://wa.me/201029529582?text=a%20%26%20b');
  });
});
