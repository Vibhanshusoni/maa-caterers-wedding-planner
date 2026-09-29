import { execFile, spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { resolve } from 'node:path';

const execFileAsync = promisify(execFile);
const previewPort = '4173';
const siteRoutes = [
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

async function waitForPreview() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${previewPort}/`);
      if (response.ok) return;
    } catch {
      // The preview server is still starting.
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 250));
  }
  throw new Error('Timed out waiting for the production preview server.');
}

const preview = spawn('pnpm', ['exec', 'vite', 'preview', '--config', 'vite.config.ts', '--host', '127.0.0.1', '--port', previewPort], {
  env: { ...process.env, PORT: previewPort, BASE_PATH: '/' },
  stdio: ['ignore', 'pipe', 'pipe'],
});

preview.stderr.on('data', (chunk) => {
  if (process.env.PRERENDER_DEBUG) process.stderr.write(chunk);
});

try {
  await waitForPreview();
  for (const route of siteRoutes) {
    const url = `http://127.0.0.1:${previewPort}${route}`;
    const { stdout } = await execFileAsync(process.env.CHROMIUM_PATH || 'chromium', [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--virtual-time-budget=2500',
      '--dump-dom',
      url,
    ], { maxBuffer: 8 * 1024 * 1024, timeout: 30000 });

    const outputDir = resolve('dist/public', route === '/' ? '' : route.slice(1));
    await mkdir(outputDir, { recursive: true });
    await writeFile(resolve(outputDir, 'index.html'), stdout, 'utf8');
  }
  console.log(`Prerendered ${siteRoutes.length} public routes.`);
} finally {
  preview.kill('SIGTERM');
}