import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createRateLimiter,
  deliverContactInquiry,
  resolveEmailProviderConfig,
  validateContactSubmission,
} from './src/utils/contactService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const app = express();
const checkRateLimit = createRateLimiter({ windowMs: 15 * 60 * 1000, maxRequests: 5 });

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '16kb' }));

app.get('/api/contact/status', (_req: Request, res: Response) => {
  const providerConfig = resolveEmailProviderConfig(process.env);
  res.json({
    configured: Boolean(providerConfig),
    provider: providerConfig ? providerConfig.provider : null,
  });
});

app.post('/api/contact', async (req: Request, res: Response) => {
  const clientIp = req.ip || 'unknown';
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSeconds));
    res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many inquiries submitted recently. Please wait a few minutes before trying again.',
    });
    return;
  }

  const validation = validateContactSubmission(req.body);
  if (validation.isHoneypot) {
    res.status(200).json({
      ok: true,
      message: 'Your inquiry has been received.',
    });
    return;
  }

  if (!validation.valid || !validation.sanitized) {
    res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      errors: validation.errors,
      error: 'Please check the highlighted fields and try again.',
    });
    return;
  }

  const providerConfig = resolveEmailProviderConfig(process.env);
  if (!providerConfig) {
    res.status(503).json({
      ok: false,
      code: 'DELIVERY_NOT_CONFIGURED',
      error:
        'Private email forwarding is not yet activated in server settings. Please reach out via LinkedIn or download the official CV PDF.',
    });
    return;
  }

  const delivery = await deliverContactInquiry(validation.sanitized, providerConfig);
  if (!delivery.ok) {
    res.status(delivery.status).json({
      ok: false,
      code: 'DELIVERY_FAILED',
      error: delivery.message,
    });
    return;
  }

  res.status(200).json({
    ok: true,
    message: delivery.message,
  });
});

app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({
      ok: false,
      code: 'INVALID_JSON',
      error: 'Invalid request body format.',
    });
    return;
  }
  next(err);
});

async function startServer() {
  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
