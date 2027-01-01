import { RenderMode, ServerRoute } from '@angular/ssr';
import { PRODUCTS } from './core/data';

export const serverRoutes: ServerRoute[] = [
  { path: 'products/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => PRODUCTS.map((p) => ({ slug: p.slug })) },
  { path: '**', renderMode: RenderMode.Prerender },
];
