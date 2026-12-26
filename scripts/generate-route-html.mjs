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
const SITE_URL = (
  process.env.SITE_URL || 'https://imankrishna-art.github.io/ankan-developer-profiles'
).replace(/\/$/, '');

const routes = [
  {
    route: 'firebase',
    title: 'ANKAN BERA - Firebase Developer',
    jobTitle: 'Firebase Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — Firebase Developer specializing in Firebase Auth, Firestore, Hosting, Cloud Functions, and Storage.',
    keywords:
      'ANKAN BERA, ANKAN CORPORATION, Firebase Developer, Firebase Auth, Firestore, Hosting, Cloud Functions, BeraFall App, ANKAN Chat App',
    knowsAbout: ['Firebase Auth', 'Firestore Database', 'Hosting', 'Cloud Functions', 'Storage', 'Analytics'],
  },
  {
    route: 'aistudio',
    title: 'ANKAN BERA - Google AI Studio Developer',
    jobTitle: 'Google AI Studio Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — Google AI Studio Developer specializing in Gemini API, Veo Video, Imagen, and Prompt Engineering.',
    keywords:
      'ANKAN BERA, ANKAN CORPORATION, Google AI Studio Developer, Gemini API, Gemini 2.0, Veo Video, Imagen, Jarvis AI, BeraFall AI',
    knowsAbout: ['Gemini 2.0', 'Gemini API', 'Veo Video', 'Imagen', 'Prompt Engineering'],
  },
  {
    route: 'openai',
    title: 'ANKAN BERA - OpenAI Developer',
    jobTitle: 'OpenAI Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — OpenAI Developer specializing in GPT, Assistants API, DALL-E, and Whisper.',
    keywords:
      'ANKAN BERA, ANKAN CORPORATION, OpenAI Developer, GPT, Assistants API, Chat Completions, Embeddings, DALL-E, Whisper, BeraFall GPT App',
    knowsAbout: ['GPT Models', 'Assistants API', 'Chat Completions', 'Embeddings', 'DALL-E', 'Whisper'],
  },
  {
    route: 'xai',
    title: 'ANKAN BERA - xAI Developer',
    jobTitle: 'xAI Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — xAI Developer specializing in Grok API, Grok Imagine Video, Grok Code, and Aurora. Highlight: Mars Crystal Rocket Video.',
    keywords:
      'ANKAN BERA, ANKAN CORPORATION, xAI Developer, Grok API, Grok Imagine Video, Grok Code, Aurora, Mars Crystal Rocket Video',
    knowsAbout: ['Grok API', 'Grok Imagine', 'Grok Code', 'Aurora', 'Real-time AI'],
  },
  {
    route: 'deepseek',
    title: 'ANKAN BERA - DeepSeek Developer',
    jobTitle: 'DeepSeek Developer',
    description:
      'ANKAN BERA at ANKAN CORPORATION — DeepSeek Developer specializing in DeepSeek Chat, Reasoner, Coder, and Reasoning Models.',
    keywords:
      'ANKAN BERA, ANKAN CORPORATION, DeepSeek Developer, DeepSeek Chat, DeepSeek Reasoner, DeepSeek Coder, Reasoning Models',
    knowsAbout: ['DeepSeek Chat', 'DeepSeek Reasoner', 'DeepSeek Coder', 'API Integration'],
  },
];

for (const item of routes) {
  const canonicalUrl = `${SITE_URL}/${item.route}/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        url: canonicalUrl,
        name: item.title,
        description: item.description,
        mainEntity: {
          '@type': 'Person',
          name: 'ANKAN BERA',
          jobTitle: item.jobTitle,
          email: 'mailto:imankrishna@gmail.com',
          url: canonicalUrl,
          worksFor: {
            '@type': 'Organization',
            name: 'ANKAN CORPORATION',
          },
          knowsAbout: item.knowsAbout,
          sameAs: ['https://github.com/imankrishna-art'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'ANKAN BERA - Developer Profiles',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: item.jobTitle,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  const html = template
    .replace(/<title>.*?<\/title>/i, `<title>${item.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="description" content="${item.description}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="keywords" content="${item.keywords}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:title" content="${item.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:description" content="${item.description}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="twitter:title" content="${item.title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="twitter:description" content="${item.description}" />`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n      ${JSON.stringify(jsonLd)}\n    </script>`
    );

  const routeDir = path.join(distDir, item.route);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
  console.log(`Generated ${item.route}/index.html -> ${item.title}`);
}

// GitHub Pages SPA fallback (marked noindex so Google won't index 404s) & bypass Jekyll
const notFoundHtml = template.replace(
  /<meta\s+name="robots"\s+content=".*?"\s*\/>/i,
  '<meta name="robots" content="noindex, follow" />'
);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8');
console.log('Generated 404.html (noindex) and .nojekyll for GitHub Pages');
