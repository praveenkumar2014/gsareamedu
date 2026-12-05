# Frontend Deployment Guide — praveenkumar2014/gsareamedu

## Frontend Stack
- **Frameworks**: Next.js, React, Tailwind CSS
- **Package Manager**: `npm`
- **Dev Server**: `npm run dev` (Port `3000`)
- **Production Build**: `npm run build`

## Public Environment Variables
- `NEXT_PUBLIC_SITE_URL`

## Platform Guides
### Vercel
- Framework preset: Next.js
- Build command: `npm run build`
- Output directory: `.next`

### Cloudflare Pages
- Build command: `npm run build`
- Output directory: `.vercel/output/static`

### Netlify
- Build command: `npm run build`
- Publish directory: `.next`

### Docker / Self-Hosted VPS (Coolify / Nginx)
- Build with `Dockerfile` and terminate TLS at reverse proxy (Caddy/Traefik/Nginx) with custom domain DNS A/CNAME records.
