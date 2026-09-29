import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const siteUrl = 'https://maa-caterers-and-wedding-planner--vibhanshusoniof.replit.app';
const publicRoutes = [
  '/',
  '/services',
  '/menu',
  '/book',
  '/gallery',
  '/about',
  '/contact',
  '/wedding-catering-jabalpur',
  '/corporate-event-catering-jabalpur',
  '/birthday-party-catering-jabalpur',
  '/wedding-planning-jabalpur',
  '/pure-veg-menu-jabalpur',
  ...[
    'katni',
    'narsinghpur',
    'seoni',
    'mandla',
    'damoh',
    'sagar',
    'rewa',
    'satna',
    'bhopal',
    'indore',
    'chhindwara',
    'sihora',
    'panagar',
    'shahpura',
  ].map((city) => `/wedding-caterers-in-${city}`),
];

const lastmod = new Date().toISOString().slice(0, 10);
const urls = publicRoutes.map((route) => `  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : '0.7'}</priority>
  </url>`).join('\n');

const output = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const outputPath = resolve('public/sitemap.xml');
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, output, 'utf8');
console.log(`Generated ${publicRoutes.length} sitemap URLs at ${outputPath}`);