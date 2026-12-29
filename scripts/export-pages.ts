import { cp, mkdir, readFile, readdir, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';

// Only this static directory is uploaded; the build-time server is never deployed.
const candidates = ['dist/client', '.output/public', 'dist'];
let source: string | undefined;
for (const directory of candidates) {
  const html = await readFile(join(directory, 'index.html'), 'utf8').catch(() => '');
  if (html.includes('Kauã de Paiva Rodrigues') && html.includes('id="projetos"')) {
    source = directory;
    break;
  }
}
if (!source) throw new Error('Não foi gerado HTML pré-renderizado do portfólio. Nenhum arquivo será publicado.');
const destination = 'dist/pages';
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
for (const entry of await readdir(source, { withFileTypes: true })) {
  if (entry.name === 'server' || entry.name === 'pages' || entry.name === '_worker.js' || entry.name === '_headers' || entry.name === '.wrangler' || entry.name.startsWith('.env')) continue;
  if (entry.isSymbolicLink()) throw new Error(`Link simbólico não permitido: ${entry.name}`);
  await cp(join(source, entry.name), join(destination, entry.name), { recursive: true });
}
const html = await readFile(join(destination, 'index.html'), 'utf8');
if (html.includes('/_serverFn/') || /https?:[^"\s<]*\.lovable\.cloud/.test(html)) {
  throw new Error('O HTML estático ainda depende de chamadas ao servidor.');
}
for (const path of ['sitemap.xml', 'robots.txt', 'favicon.svg', '.nojekyll']) {
  await stat(join(destination, path));
}
let files = 0;
let bytes = 0;
async function measure(directory: string): Promise<void> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Link simbólico não permitido: ${path}`);
    if (entry.isDirectory()) await measure(path);
    else { files++; bytes += (await stat(path)).size; }
  }
}
await measure(destination);
if (files > 10000 || bytes > 1024 ** 3) throw new Error('Exportação ultrapassa o limite de segurança para GitHub Pages.');
console.log(`HTML pré-renderizado e assets exportados: ${destination} (${files} arquivos, ${bytes} bytes).`);