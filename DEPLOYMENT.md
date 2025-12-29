# PokeTimer 16-Bit - Deployment

## Live URLs

| Environment | URL |
|-------------|-----|
| **Production** | https://projylblj61767037049672.vercel.app |
| **GitHub Repo** | https://github.com/Vishal2602/poketimer-16bit |

## Build Commands

```bash
# Install dependencies
npm install

# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Lint code
npm run lint
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 |
| Build Tool | Vite 6 |
| Styling | CSS (vanilla) |
| Hosting | Vercel |
| CI/CD | Vercel (auto-deploy on push) |

## Environment Notes

- **No environment variables required** - The app runs entirely client-side
- **No backend/API** - Pure frontend application
- **Web Audio API** - Required for 8-bit sound effects (supported in all modern browsers)
- **Google Fonts** - Loads "Press Start 2P" font for authentic retro look

## Deployment Configuration

Vercel auto-detected settings:
- **Build Command:** `vite build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Node.js Version:** 18.x

## Continuous Deployment

The repository is connected to Vercel. Any push to the `master` branch will automatically trigger a new production deployment.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- **Initial Bundle:** ~152 KB JS (gzipped: ~49 KB)
- **CSS:** ~13 KB (gzipped: ~3 KB)
- **No external API calls**
- **Instant load time**
