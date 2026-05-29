import type { Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'http';
import { loadEnv } from 'vite';

type ApiHandler = (
  req: IncomingMessage & { query?: Record<string, string | string[]> },
  res: ServerResponse,
) => Promise<void | ServerResponse>;

function parseQuery(url: string): Record<string, string> {
  const query: Record<string, string> = {};
  const search = url.split('?')[1];
  if (!search) return query;
  for (const part of search.split('&')) {
    const [key, value] = part.split('=');
    if (key) query[decodeURIComponent(key)] = decodeURIComponent(value || '');
  }
  return query;
}

function createVercelResponse(res: ServerResponse) {
  return {
    status(code: number) {
      res.statusCode = code;
      return {
        json(body: unknown) {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        },
      };
    },
  };
}

async function runHandler(
  handler: ApiHandler,
  req: IncomingMessage,
  res: ServerResponse,
) {
  const url = req.url || '/';
  const vercelReq = Object.assign(req, { query: parseQuery(url) });
  const vercelRes = createVercelResponse(res);
  await handler(
    vercelReq as Parameters<ApiHandler>[0],
    vercelRes as unknown as Parameters<ApiHandler>[1],
  );
}

export function apiPlugin(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      Object.assign(process.env, env);

      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (!url?.startsWith('/api/')) return next();

        try {
          if (url === '/api/company-search') {
            const mod = await server.ssrLoadModule('/api/company-search.ts');
            await runHandler(mod.default, req, res);
            return;
          }
          if (url === '/api/financials') {
            const mod = await server.ssrLoadModule('/api/financials.ts');
            await runHandler(mod.default, req, res);
            return;
          }
          res.statusCode = 404;
          res.end(JSON.stringify({ error: 'Not found' }));
        } catch (error) {
          console.error('API error:', error);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Internal server error' }));
        }
      });
    },
  };
}
