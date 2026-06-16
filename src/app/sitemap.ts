import type { MetadataRoute } from 'next';
import { PRODUCTS_DB } from '@/store/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ajaveda.com';

  // Core static pages of the website
  const staticRoutes = [
    '',
    '/about',
    '/collection',
    '/contact',
    '/recommendation',
    '/research',
    '/results',
    '/privacy-policy',
    '/returns-exchange',
    '/shipping-policy',
    '/terms-conditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === '' ? 'daily' : 'weekly') as 'daily' | 'weekly',
    priority: route === '' ? 1.0 : route === '/collection' || route === '/recommendation' ? 0.9 : 0.8,
  }));

  // Dynamic product detail pages
  const productRoutes = Object.keys(PRODUCTS_DB).map((id) => ({
    url: `${baseUrl}/products/${id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
