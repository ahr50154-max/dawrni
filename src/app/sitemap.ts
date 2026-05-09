import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://dawrni.de';
const LOCALES = ['de', 'en'];

function staticRoutes(): MetadataRoute.Sitemap {
  const paths = ['', '/services', '/categories', '/companies', '/about', '/contact', '/privacy', '/terms'];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of LOCALES) {
    for (const path of paths) {
      entries.push({
        url: `${BASE_URL}/${locale}${path}`,
        changeFrequency: path === '' ? 'daily' : 'weekly',
        priority: path === '' ? 1.0 : 0.8,
        lastModified: new Date(),
      });
    }
  }
  return entries;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes();
}
