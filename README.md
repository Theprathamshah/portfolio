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
│   ├── hooks/               # useGitHubData, useFocusTrap
│   ├── types/index.ts
│   ├── App.tsx              # Routes
│   └── main.tsx
├── index.html               # Meta tags + pre-paint theme script
└── netlify.toml             # SPA redirect, headers, cache rules
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms key for the contact form (public by design) |
| `VITE_RESUME_URL` | Optional; overrides `/resume.pdf` |

## License

MIT
