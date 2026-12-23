import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'about', loadComponent: () => import('./pages/about/about').then((m) => m.About) },
  { path: 'products', loadComponent: () => import('./pages/products/products').then((m) => m.Products) },
  { path: 'products/:slug', loadComponent: () => import('./pages/product-details/product-details').then((m) => m.ProductDetails) },
  { path: 'projects', loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects) },
  { path: 'projects/:slug', loadComponent: () => import('./pages/project-details/project-details').then((m) => m.ProjectDetails) },
  { path: 'factory', loadComponent: () => import('./pages/factory/factory').then((m) => m.Factory) },
  { path: 'quote', loadComponent: () => import('./pages/quote/quote').then((m) => m.Quote) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
  { path: 'visualizer', loadComponent: () => import('./pages/visualizer/visualizer').then((m) => m.Visualizer) },
  { path: 'catalog', loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];
