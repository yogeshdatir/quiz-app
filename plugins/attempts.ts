import { randomUUID } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import type { Plugin } from 'vite';

const DIR = 'quizzes/attempts';

export const attemptsPlugin = (): Plugin => ({
  name: 'attempts',
  configureServer(server) {
    server.middlewares.use('/api/attempts', async (req, res) => {
      try {
        await mkdir(DIR, { recursive: true });

        if (req.method === 'POST') {
          req.setEncoding('utf8');
          let body = '';
          for await (const chunk of req) body += chunk;
          const json = JSON.stringify(JSON.parse(body), null, 2);
          await writeFile(`${DIR}/${Date.now()}-${randomUUID()}.json`, json);
          res.statusCode = 201;
          return res.end();
        }

        const names = (await readdir(DIR)).filter((n) => n.endsWith('.json'));
        const files = await Promise.all(
          names.map((n) => readFile(`${DIR}/${n}`, 'utf8')),
        );
        res.setHeader('Content-Type', 'application/json');
        res.end(`[${files.join(',')}]`);
      } catch (error) {
        console.error(error);
        res.statusCode = 500;
        res.end();
      }
    });
  },
});
