import type { MetadataRoute } from 'next';
import { SEO_DESCRIPTION, SITE_NAME } from '@/lib/seo';

<<<<<<< HEAD
export const dynamic = 'force-static';

=======
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Xóa Metadata AI & EXIF Mức Byte`,
    short_name: SITE_NAME,
    description: SEO_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#0f172a',
    lang: 'vi',
  };
}
