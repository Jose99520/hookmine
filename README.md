# HookMine Website V2.0

> AI-Powered Intelligence Platform for Creators

[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com)
[![Framework](https://img.shields.io/badge/Next.js-15-blue?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm / yarn / pnpm
- Vercel CLI (`npm i -g vercel`)
- Git

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd hookmine-website-v2
npm install
```

### 2. Local Development
```bash
npm run dev
# Open http://localhost:3000
```

### 3. One-Click Deploy
```bash
./scripts/deploy.sh
```

This script will:
- ✅ Check prerequisites
- ✅ Install dependencies
- ✅ Build the project
- ✅ Deploy to Vercel
- ✅ Show Cloudflare DNS configuration guide

## 📁 Project Structure

```
hookmine-website-v2/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind CSS + custom utilities
│   │   ├── layout.tsx           # Root layout with fonts & metadata
│   │   └── page.tsx             # Main landing page (all sections)
│   ├── components/              # Shared components (reserved for V2.1)
│   └── lib/                     # Utilities (reserved for V2.1)
├── public/                      # Static assets
├── scripts/
│   └── deploy.sh                # One-click deploy script
├── package.json
├── next.config.ts               # Next.js static export config
├── vercel.json                  # Vercel deployment config
├── tailwind.config.ts           # Tailwind theme customization
├── postcss.config.mjs           # PostCSS config
├── tsconfig.json
├── .env.example
└── .gitignore
```

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--hookmine-black` | `#0A0A0F` | Background |
| `--hookmine-card` | `#1A1A24` | Card surfaces |
| `--hookmine-border` | `#2A2A3A` | Borders |
| `--hookmine-primary` | `#00D4FF` | Primary accent |
| `--hookmine-secondary` | `#7B61FF` | Secondary accent |
| `--hookmine-accent` | `#FF6B6B` | Error/warning |

### Typography
- **Primary**: Inter (Google Fonts)
- **Mono**: JetBrains Mono (Google Fonts)

## 🌐 Deployment Architecture

```
User → Cloudflare (DNS + CDN + SSL)
            ↓
       Vercel Edge Network
            ↓
    Next.js Static Export
```

### Cloudflare DNS Records
| Type | Name | Target | Proxy |
|------|------|--------|-------|
| CNAME | `www` | `cname.vercel-dns.com` | 🟠 Proxied |
| CNAME | `@` | `cname.vercel-dns.com` | 🟠 Proxied |

### SSL/TLS Settings
- **Mode**: Full (strict)
- **Always Use HTTPS**: ON
- **Minimum TLS Version**: 1.2

## 📦 Build Output

Static export generates:
```
dist/
├── index.html
├── _next/
│   ├── static/
│   │   ├── css/...
│   │   ├── js/...
│   │   └── media/...
└── ...
```

## 🔧 Configuration Files

### `next.config.ts`
```typescript
output: 'export'      // Static HTML export
distDir: 'dist'       // Output directory
images.unoptimized   // Required for static export
trailingSlash: true   // SEO-friendly URLs
```

### `vercel.json`
- Security headers (X-Frame-Options, CSP, etc.)
- Cache control for static assets
- GitHub integration disabled (manual deploy)

## 🛡️ Security Headers

| Header | Value |
|--------|-------|
| X-Frame-Options | DENY |
| X-Content-Type-Options | nosniff |
| Referrer-Policy | strict-origin-when-cross-origin |
| Permissions-Policy | camera=(), microphone=(), geolocation=() |

## 📝 Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Optional variables:
- `NEXT_PUBLIC_GA_ID` — Google Analytics
- `NEXT_PUBLIC_POSTHOG_KEY` — PostHog analytics
- `WAITLIST_API_URL` — Waitlist backend endpoint

## 🔄 V2.1 Roadmap (Demo Phase)

- [ ] Interactive Demo: Input competitor URL → AI analysis
- [ ] API Routes: `/api/analyze` endpoint
- [ ] Dashboard preview (static mockup)
- [ ] Video preview component
- [ ] Testimonials section

## 🐛 Troubleshooting

### Build fails with "Image optimization"
Ensure `images.unoptimized: true` in `next.config.ts` (required for static export).

### Vercel CLI not found
```bash
npm install -g vercel
vercel login
```

### Cloudflare DNS not resolving
- Wait 5-10 minutes for propagation
- Check with: `dig hookmine.ai +short`
- Verify CNAME target: `cname.vercel-dns.com`

### Custom domain not working on Vercel
1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add `hookmine.ai` and `www.hookmine.ai`
3. Verify DNS records match

## 📄 License

Proprietary — HookMine Inc.

## 🤝 Support

- Email: support@hookmine.ai
- Twitter: [@hookmine](https://twitter.com/hookmine)
- Discord: [Join Community](https://discord.gg/hookmine)

---

Built with ❤️ by the HookMine Team
