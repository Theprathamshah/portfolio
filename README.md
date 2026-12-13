# Pratham Shah — Portfolio

Personal portfolio for a backend & distributed systems engineer, built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Live at https://prathamshah.netlify.app/.

## Features

- Light and dark themes that follow the system setting, with a toggle that is remembered
- Animations that respect the OS "reduce motion" setting
- Mobile-first responsive layout
- Route-based code splitting (one lazy chunk per page)
- All content lives in `src/data/portfolio.ts`, so most updates need no component changes

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

## Local Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Customization

### Personal Information
Edit `src/data/portfolio.ts` to update:
- Tech stack categories and items
- Work experience entries
- Profile cards (GitHub, LeetCode)
- Social links

### Styling
- Colors: `tailwind.config.js` - modify the `neon` and `dark` color palettes
- Fonts: Update Google Fonts link in `index.html`
- Animations: Modify Framer Motion variants in components

### SEO
Update meta tags in `index.html`:
- Title
- Description
- Open Graph tags
- Twitter card tags

## Netlify Deployment

### Option 1: Deploy via Netlify UI

1. Push your code to GitHub/GitLab/Bitbucket
2. Log in to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize site**
   ```bash
   netlify init
   ```

4. **Deploy**
   ```bash
   # Deploy preview
   netlify deploy

   # Deploy to production
   netlify deploy --prod
   ```

### Option 3: Drag & Drop

1. Run `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to deploy

## Project Structure

```
portfolio/
├── public/                  # favicon, og-image, resume.pdf, project images, robots/sitemap
├── src/
│   ├── components/
│   │   ├── layout/          # Layout (page shell, transitions), Navbar
│   │   ├── sections/        # One component per page: Hero, Projects, Experience,
│   │   │                    # TechStack, Profiles (achievements), Contact, Footer
│   │   └── ui/              # ProjectCard, TechBadge, SystemArchitecture, Icons, ...
│   ├── context/             # ThemeContext
│   ├── data/portfolio.ts    # All site content
│   ├── data/seo.ts          # Per-route titles/descriptions (drives pre-rendering)
│   ├── entry-server.tsx     # Build-time renderer
│   ├── hooks/               # useGitHubData, useFocusTrap
│   ├── types/index.ts
│   ├── App.tsx              # Routes
│   └── main.tsx
├── content/blog/            # Blog posts (Markdown)
├── scripts/prerender.mjs     # Build-time pre-rendering, 404.html, sitemap.xml, rss.xml
├── scripts/vite-plugin-blog.ts  # Markdown → HTML + syntax highlighting at build time
├── index.html               # HTML template + pre-paint theme script
└── netlify.toml             # Headers, cache rules
```

## Writing a blog post

1. Create `content/blog/<slug>.md`. The file name becomes the URL: `/blog/<slug>`.
2. Start it with frontmatter:

   ```yaml
   ---
   title: "Cutting a Lambda receipt API from 30 seconds to 1"
   description: "One or two sentences. Used in lists, search results and link previews."
   date: 2026-12-13          # YYYY-MM-DD
   updated: 2027-01-05       # optional
   tags: [aws, performance]
   project: ScatterMerge     # optional: exact project title from portfolio.ts; links the post from that case study
   draft: true               # drafts show only in `npm run dev` and are stripped from production builds
   ---
   ```

3. Write Markdown below it. Fenced code blocks are syntax-highlighted at build time (for example ```` ```java ````).
   Put images in `public/blog/` and reference them as `/blog/your-image.png`.
4. Preview with `npm run dev` at `/blog`. Set `draft: false` to publish.

The Blog nav link, the home page's "Latest writing" section, the RSS feed (`/rss.xml`) and the sitemap entries
appear automatically once at least one post is published. Cross-posting to dev.to, Hashnode or LinkedIn? Set the
canonical URL there to the post's URL on this site, so search engines credit your copy.

## How the build works

`npm run build` does four steps:

1. `tsc -b`: type-check
2. `vite build`: client bundle into `dist/`
3. `vite build --ssr src/entry-server.tsx`: a throwaway server bundle into `dist-ssr/`
4. `node scripts/prerender.mjs`: renders every route listed in `src/data/seo.ts` (including published blog posts) to `dist/<route>/index.html` with its own title, description, canonical URL and Open Graph/Twitter tags; writes `dist/404.html`, `dist/sitemap.xml` and `dist/rss.xml`; deletes `dist-ssr/`

In the browser, `main.tsx` hydrates the pre-rendered HTML. Netlify serves `404.html` with a real 404 status for unknown paths, so there is no SPA catch-all redirect.

**Adding a page:** add the `<Route>` in `src/App.tsx` *and* an entry in `routeMeta` in `src/data/seo.ts`. A route missing from `seo.ts` is not pre-rendered and will 404 when loaded directly.

**Pre-rendering rules:** don't read `window`, `document` or `localStorage` while rendering (only inside `useEffect`/handlers), and don't render anything that differs between build time and the browser (current path on the 404 page, dates, random values) until after mount.

## Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms key for the contact form (public by design) |
| `VITE_RESUME_URL` | Optional; overrides `/resume.pdf` |

## License

MIT
