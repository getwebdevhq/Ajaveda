import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://ajaveda.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '', // Allow crawling of the whole site since there are no admin/private routes
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
