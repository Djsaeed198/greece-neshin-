import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllPersianSitemapEntries } from './src/utils/persianRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactSubmission {
  id: string;
  name: string;
  contact: string;
  route: string;
  message: string;
  createdAt: string;
}

interface CommentRecord {
  id: number;
  name: string;
  date: string;
  text: string;
}

const submissions: ContactSubmission[] = [];
const commentsBySlug = new Map<string, CommentRecord[]>();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '256kb' }));

  // API: Health Check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'greece-iran.ir', runtime: 'node' });
  });

  // API: Live Athens Clock
  app.get('/api/athens-time', (_req, res) => {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Athens',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);
    res.json({ timezone: 'Europe/Athens', time: formatted, iso: now.toISOString() });
  });

  // API: Consultation / Contact Intake
  app.post('/api/contact', (req, res) => {
    const body = req.body as Partial<ContactSubmission>;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const contact = typeof body?.contact === 'string' ? body.contact.trim() : '';
    const route = typeof body?.route === 'string' ? body.route.trim() : 'عمومی';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'نام معتبر وارد کنید.' });
      return;
    }
    if (contact.length < 5 || contact.length > 120) {
      res.status(400).json({ error: 'ایمیل یا شماره تماس معتبر وارد کنید.' });
      return;
    }
    if (message.length < 8 || message.length > 2000) {
      res.status(400).json({ error: 'شرح درخواست باید حداقل ۸ کاراکتر باشد.' });
      return;
    }

    const record: ContactSubmission = {
      id: `GR-${Date.now().toString(36).toUpperCase()}`,
      name,
      contact,
      route,
      message,
      createdAt: new Date().toISOString(),
    };
    submissions.unshift(record);
    if (submissions.length > 200) submissions.pop();

    res.status(201).json({ ok: true, referenceId: record.id });
  });

  // API: Article Comments
  app.get('/api/comments/:slug', (req, res) => {
    const slug = String(req.params.slug || '').slice(0, 120);
    res.json({ comments: commentsBySlug.get(slug) ?? [] });
  });

  app.post('/api/comments/:slug', (req, res) => {
    const slug = String(req.params.slug || '').slice(0, 120);
    const body = req.body as { name?: unknown; text?: unknown };
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const text = typeof body?.text === 'string' ? body.text.trim() : '';

    if (name.length < 2 || name.length > 80 || text.length < 8 || text.length > 1000) {
      res.status(400).json({ error: 'نام و متن دیدگاه معتبر نیست.' });
      return;
    }

    const comment: CommentRecord = {
      id: Date.now(),
      name,
      date: 'هم‌اکنون',
      text,
    };
    const existing = commentsBySlug.get(slug) ?? [];
    commentsBySlug.set(slug, [comment, ...existing].slice(0, 50));
    res.status(201).json({ ok: true, comment });
  });

  // Technical SEO & GEO 2026: /robots.txt (Search & AI Search crawlers)
  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/+$/, '') ||
      `${req.protocol}://${req.get('host') || 'greece-iran.ir'}`;
    const body = [
      'User-agent: Googlebot',
      'Allow: /',
      '',
      'User-agent: Bingbot',
      'Allow: /',
      '',
      'User-agent: GPTBot',
      'Allow: /',
      '',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      '',
      'User-agent: Google-Extended',
      'Allow: /',
      '',
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain; charset=utf-8').send(body);
  });

  // Technical SEO: Dynamic XML Sitemap with 100% Persian URLs for all pages, tools & articles
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/+$/, '') ||
      `${req.protocol}://${req.get('host') || 'greece-iran.ir'}`;

    const lastmod = '2026-04-01';
    const entries = getAllPersianSitemapEntries();
    const urls = entries.map(({ path: pagePath, priority, changefreq }) => {
      const loc = pagePath === '/' ? `${baseUrl}/` : encodeURI(`${baseUrl}${pagePath}`);
      return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  // Serve Vite middleware in dev, or built static dist in production
  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`greece-iran.ir Node.js server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
