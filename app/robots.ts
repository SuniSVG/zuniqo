import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

<<<<<<< HEAD
export const dynamic = 'force-static';

=======
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
