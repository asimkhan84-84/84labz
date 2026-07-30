import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/platform', '/about', '/contact', '/privacy'].map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));
}
