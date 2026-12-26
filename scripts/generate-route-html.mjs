import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf-8');

const routes = [
  {
    route: 'firebase',
    title: 'ANKAN BERA - Firebase Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — Firebase Developer specializing in Firebase Auth, Firestore, Hosting, Cloud Functions, and Storage.',
  },
  {
    route: 'aistudio',
    title: 'ANKAN BERA - Google AI Studio Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — Google AI Studio Developer specializing in Gemini API, Veo Video, Imagen, and Prompt Engineering.',
  },
  {
    route: 'openai',
    title: 'ANKAN BERA - OpenAI Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — OpenAI Developer specializing in GPT, Assistants API, DALL-E, and Whisper.',
  },
  {
    route: 'xai',
    title: 'ANKAN BERA - xAI Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — xAI Developer specializing in Grok API, Grok Imagine Video, Grok Code, and Aurora.',
  },
  {
    route: 'deepseek',
    title: 'ANKAN BERA - DeepSeek Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — DeepSeek Developer specializing in DeepSeek Chat, Reasoner, Coder, and Reasoning Models.',
  },
];

for (const item of routes) {
  const html = template
    .replace(/<title>.*?<\/title>/i, `<title>${item.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="description" content="${item.description}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:title" content="${item.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:description" content="${item.description}" />`
    );

  const routeDir = path.join(distDir, item.route);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
  console.log(`Generated ${item.route}/index.html -> ${item.title}`);
}

// GitHub Pages SPA fallback & bypass Jekyll processing
fs.writeFileSync(path.join(distDir, '404.html'), template, 'utf-8');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8');
console.log('Generated 404.html and .nojekyll for GitHub Pages');
