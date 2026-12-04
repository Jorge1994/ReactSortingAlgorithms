import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const output = resolve('tmp/sortviz-e2e');
const base = '/sortviz/';
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname);
    if (!pathname.startsWith(base)) {
      response.writeHead(404).end();
      return;
    }

    const route = pathname.slice(base.length);
    const target = resolve(output, route);
    if (target !== output && !target.startsWith(output + sep)) {
      response.writeHead(404).end();
      return;
    }

    const extension = extname(target);
    try {
      const body = await readFile(extension ? target : resolve(target, 'index.html'));
      response.writeHead(200, { 'Content-Type': contentTypes[extension || '.html'] }).end(body);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      const body = await readFile(resolve(output, '404.html'));
      response.writeHead(404, { 'Content-Type': contentTypes['.html'] }).end(body);
    }
  } catch {
    response.writeHead(500).end();
  }
}).listen(4175, '127.0.0.1');
