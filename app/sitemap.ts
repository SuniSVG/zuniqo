import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

<<<<<<< HEAD
export const dynamic = 'force-static';

=======
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          vi: siteUrl,
          en: siteUrl,
          zh: siteUrl,
        },
      },
    },
  ];
}
