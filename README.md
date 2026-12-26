# ANKAN BERA — Developer Profiles Website

A single React + Vite + TypeScript + Tailwind CSS project for **ANKAN CORPORATION** with **6 separate routes** (Home + 5 dedicated, shareable AI Developer profile pages).

## Brand
- **Developer:** ANKAN BERA
- **Organization:** ANKAN CORPORATION
- **Email:** `imankrishna@gmail.com`
- **Tagline:** Build. Explore. Innovate.
- **Theme:** Obsidian Black (`#0A0A0A`), Gold (`#FFD700`), White, Glassmorphism, Hover Animations, Fully Mobile Responsive

## Separate Shareable Routes

| Route | Page Title | Focus |
| :--- | :--- | :--- |
| `/` | `ANKAN BERA - Developer Profiles` | Hub page linking to all 5 profiles |
| `/firebase` | `ANKAN BERA - Firebase Developer` | Firebase Auth, Firestore, Hosting, Cloud Functions, Storage |
| `/aistudio` | `ANKAN BERA - Google AI Studio Developer` | Gemini API, Veo Video, Imagen, Prompt Engineering |
| `/openai` | `ANKAN BERA - OpenAI Developer` | GPT, Assistants API, DALL-E, Whisper |
| `/xai` | `ANKAN BERA - xAI Developer` | Grok API, Grok Imagine Video, Grok Code, Aurora |
| `/deepseek` | `ANKAN BERA - DeepSeek Developer` | DeepSeek Chat, Reasoner, Coder, Reasoning Models |

After deploying on GitHub Pages, each page has its own live direct link:
- `https://imankrishna-art.github.io/ankan-developer-profiles/`
- `https://imankrishna-art.github.io/ankan-developer-profiles/firebase`
- `https://imankrishna-art.github.io/ankan-developer-profiles/aistudio`
- `https://imankrishna-art.github.io/ankan-developer-profiles/openai`
- `https://imankrishna-art.github.io/ankan-developer-profiles/xai`
- `https://imankrishna-art.github.io/ankan-developer-profiles/deepseek`

Or after deploying on Netlify:
- `https://yoursite.netlify.app/`
- `https://yoursite.netlify.app/firebase`
- `https://yoursite.netlify.app/aistudio`
- `https://yoursite.netlify.app/openai`
- `https://yoursite.netlify.app/xai`
- `https://yoursite.netlify.app/deepseek`

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm build
pnpm preview
```

Running `pnpm build` executes:
1. `tsc -b` (TypeScript type check)
2. `vite build` (production bundle in `dist/`)
3. `node scripts/generate-route-html.mjs` (creates `dist/firebase/index.html`, `dist/aistudio/index.html`, `dist/openai/index.html`, `dist/xai/index.html`, and `dist/deepseek/index.html` with each page's exact `<title>` and meta description baked in for link previews and direct navigation)

## Deploy to Netlify

### Option 1: Git Repository (Recommended)
1. Push this `ankan-developer-profiles` folder to GitHub, GitLab, or Bitbucket.
2. Sign in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
3. Select your repository.
4. Netlify automatically detects `netlify.toml`, or use these settings manually:
   - **Build command:** `pnpm build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.

### Option 2: Netlify CLI
```bash
pnpm add -g netlify-cli
pnpm build
netlify deploy --prod --dir=dist
```

### Option 3: Drag & Drop
1. Run `pnpm build` locally.
2. Open [Netlify Drop](https://app.netlify.com/drop).
3. Drag the generated `dist/` folder onto the page.

> **SPA Routing Included:** Both `netlify.toml` (`[[redirects]] from = "/*" to = "/index.html" status = 200`) and `public/_redirects` are already configured so refreshing or opening any of the 5 links directly works without 404 errors.

## Footer
`© 2026 ANKAN CORPORATION - ANKAN BERA`
