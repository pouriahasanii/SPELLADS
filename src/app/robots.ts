import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

// TODO(phase-0): تا قبل از انتشار نهایی، در محیط staging می‌توان allow را به disallow تغییر داد تا ایندکس نشود.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
