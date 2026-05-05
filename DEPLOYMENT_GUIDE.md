# 🚀 HookMine Website V2.0 — Complete Deployment Guide

## Vercel + Cloudflare (hookmine.ai)

> Last updated: 2026-05-05 | Based on 2026 production-tested best practices

---

## 📋 Pre-Deployment Checklist

- [ ] Node.js 20+ installed
- [ ] Vercel CLI installed (`npm i -g vercel`)
- [ ] Vercel account created (https://vercel.com/signup)
- [ ] Cloudflare account with hookmine.ai domain registered
- [ ] Git repository initialized (optional but recommended)

---

## Step 1: Project Setup (Local)

### 1.1 Extract Project Files

```bash
# Download the project files to your local machine
# Then:
cd hookmine-website-v2
```

### 1.2 Install Dependencies

```bash
npm install
# or: yarn install
# or: pnpm install
```

### 1.3 Verify Local Build

```bash
npm run build
```

Expected output:
```
▲ Next.js 15.3.0
✓ Linting and checking validity of types
✓ Generating static pages (3/3)
✓ Finalizing page optimization

Route (app)                                Size     First Load JS
┌ ○ /                                      45.2 kB        120 kB
└ ○ /404                                   3.45 kB       78.2 kB

○  (Static)  prerendered as static content
```

### 1.4 Test Locally (Optional)

```bash
npm run dev
# Open http://localhost:3000
```

---

## Step 2: Deploy to Vercel

### Option A: One-Click Script (Recommended)

```bash
./scripts/deploy.sh
```

This interactive script handles:
- ✅ Prerequisite checks
- ✅ Dependency installation
- ✅ Build verification
- ✅ Vercel authentication
- ✅ Project linking
- ✅ Production deployment
- ✅ Cloudflare DNS configuration guide

### Option B: Manual Vercel CLI

```bash
# Login (one-time)
vercel login

# Link project to Vercel
vercel link

# Deploy to production
vercel --prod
```

### Option C: Vercel Dashboard (Git Integration)

1. Push code to GitHub/GitLab/Bitbucket
2. Go to https://vercel.com/new
3. Import your repository
4. Framework Preset: **Next.js** (auto-detected)
5. Build Command: `next build`
6. Output Directory: `dist`
7. Click **Deploy**

---

## Step 3: Configure Custom Domain (hookmine.ai)

### ⚠️ CRITICAL: 2026 DNS Changes

Vercel has migrated from the old A record (`76.76.21.21`) to **CNAME-based records** for all domains. This is the current recommended approach.

### 3.1 In Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Select your HookMine project
3. Click **Settings → Domains**
4. Click **Add Domain**
5. Enter: `hookmine.ai`
6. **UNCHECK** "Redirect to www" — apex as canonical is cleaner in 2026
7. Click **Save**
8. Status will show **Invalid Configuration** — this is expected

### 3.2 Get Your Unique CNAME Record

1. In Vercel, click **Edit** next to your domain
2. Select **Manual setup**
3. Vercel will display a unique CNAME record:
   ```
   Type:  CNAME
   Name:  @
   Value: <project-hash>.vercel-dns-xxx.com
   ```
4. **Copy this Value** — you'll need it for Cloudflare

### 3.3 In Cloudflare Dashboard

1. Go to https://dash.cloudflare.com
2. Select **hookmine.ai**
3. Navigate to **DNS → Records**

#### Add CNAME Records:

| Type | Name (Host) | Target | TTL | Proxy Status |
|------|-------------|--------|-----|--------------|
| CNAME | `@` | `<your-unique-vercel-cname>` | Auto | ⚪ **DNS Only** (gray cloud) |
| CNAME | `www` | `cname.vercel-dns.com` | Auto | ⚪ **DNS Only** (gray cloud) |

> **⚠️ CRITICAL:** Set Proxy Status to **DNS Only** (gray cloud) during initial SSL provisioning. Vercel cannot issue SSL certificates if Cloudflare proxy is enabled (orange cloud).

> **✓ Note:** Cloudflare automatically handles CNAME flattening on the apex domain (@). No special configuration needed for root domain CNAME.

### 3.4 Wait for SSL Provisioning

1. Vercel auto-detects DNS propagation in **2-10 minutes**
2. Once green check ✅ appears, SSL certificate is automatically issued
3. Test: `https://hookmine.ai`

### 3.5 (Optional) Re-enable Cloudflare Proxy

After SSL is confirmed working:

1. In Cloudflare, change Proxy Status to **Proxied** (orange cloud) for both records
2. This enables Cloudflare CDN, DDoS protection, and Web Analytics
3. Go to **SSL/TLS → Overview**
4. Set encryption mode to: **Full (strict)**

### 3.6 SSL/TLS Edge Certificates

1. Go to **SSL/TLS → Edge Certificates**
2. Enable:
   - ✅ **Always Use HTTPS**
   - ✅ **Automatic HTTPS Rewrites**
   - ✅ **Opportunistic Encryption**

### 3.7 Page Rules (Recommended)

Add these rules for optimal caching:

**Rule 1: Cache Static Assets**
- URL: `*hookmine.ai/_next/static/*`
- Settings:
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 month
  - Browser Cache TTL: 1 month

**Rule 2: Force HTTPS**
- URL: `http://*hookmine.ai/*`
- Settings:
  - Always Use HTTPS: ON

### 3.8 Verify DNS Propagation

```bash
# Check CNAME for root
dig hookmine.ai CNAME +short

# Check CNAME for www
dig www.hookmine.ai CNAME +short

# Expected output:
# <your-vercel-cname>.vercel-dns-xxx.com
# cname.vercel-dns.com
```

Wait 5-10 minutes for full propagation. Use https://dnschecker.org to verify globally.

---

## Step 4: Post-Deployment Verification

### 4.1 Test HTTPS

```bash
curl -I https://hookmine.ai
# Should return HTTP/2 200 with security headers
```

### 4.2 Test Security Headers

```bash
curl -I https://hookmine.ai | grep -E "X-Frame|X-Content|Referrer|Permissions|Strict-Transport"
```

Expected:
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=()
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

### 4.3 Test Static Asset Caching

```bash
curl -I https://hookmine.ai/_next/static/css/xxx.css
# Should have: Cache-Control: public, max-age=31536000, immutable
```

### 4.4 Lighthouse Score

Run Chrome DevTools Lighthouse audit:
- Expected: 95+ Performance, 100 Accessibility, 100 Best Practices, 100 SEO

---

## Step 5: Analytics Setup (Optional)

### Google Analytics 4

1. Create GA4 property: https://analytics.google.com
2. Copy Measurement ID (G-XXXXXXXXXX)
3. Add to `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```
4. Redeploy: `vercel --prod`

### PostHog

1. Sign up: https://posthog.com
2. Copy Project API Key
3. Add to `.env.local`:
```
NEXT_PUBLIC_POSTHOG_KEY=phc_xxxxxxxx
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

### Cloudflare Web Analytics

1. In Cloudflare Dashboard → **Analytics → Web Analytics**
2. Add site: `hookmine.ai`
3. Already covered by Proxy (if enabled)

---

## Step 6: Waitlist Backend Integration (V2.1 Prep)

Current waitlist form is frontend-only (stores email in component state).

For production, connect to a backend:

### Option A: Simple Formspree

Replace the form in `src/app/page.tsx`:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option B: Custom API (V2.1)

Create `src/app/api/waitlist/route.ts`:
```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email } = await request.json();
  // Store in database, send welcome email, etc.
  return NextResponse.json({ success: true });
}
```

> Note: This requires switching from static export (`output: 'export'`) to serverless (`output: 'standalone'`).

---

## 🔧 Troubleshooting

### Issue: "Build failed — Image optimization"

**Cause:** Next.js Image component requires server runtime  
**Fix:** Already handled — `images.unoptimized: true` in `next.config.ts`

### Issue: "Custom domain not working"

**Checklist:**
1. DNS records match Vercel requirements exactly (CNAME, not A record)
2. Cloudflare Proxy Status is ⚪ **DNS Only** during SSL provisioning
3. SSL mode is Full (strict) after re-enabling proxy
4. Waited 10+ minutes for propagation
5. Vercel domain status shows ✅ Valid

### Issue: "SSL certificate not issued"

**Cause:** Cloudflare proxy (orange cloud) is blocking Vercel's SSL verification  
**Fix:**
1. Set Cloudflare Proxy to ⚪ DNS Only (gray cloud)
2. Wait 2-10 minutes for Vercel to detect and issue SSL
3. Once green check appears, can re-enable proxy

### Issue: "CSS not loading / 404 on _next/static"

**Fix:** Ensure `trailingSlash: true` in `next.config.ts`

### Issue: "Vercel CLI login loop"

```bash
# Clear credentials and re-login
vercel logout
vercel login
```

### Issue: "Cloudflare 522/523 errors"

**Cause:** Origin server (Vercel) not responding or SSL mismatch  
**Fix:**
1. Check Vercel deployment status
2. Temporarily set Cloudflare Proxy to ⚪ DNS Only
3. Test direct Vercel URL
4. Re-enable Proxy once resolved

---

## 📊 Performance Benchmarks

Expected metrics after deployment:

| Metric | Target | Tool |
|--------|--------|------|
| First Contentful Paint | < 1.0s | Lighthouse |
| Largest Contentful Paint | < 2.5s | Lighthouse |
| Time to Interactive | < 3.0s | Lighthouse |
| Cumulative Layout Shift | < 0.1 | Lighthouse |
| Speed Index | < 1.5s | Lighthouse |
| Total Blocking Time | < 200ms | Lighthouse |

---

## 🔄 Update & Redeploy

### Minor Updates (Content/Copy)

```bash
# Edit files
vim src/app/page.tsx

# Rebuild & deploy
npm run build
vercel --prod
```

### Major Updates (Dependencies)

```bash
# Update packages
npm update

# Test locally
npm run dev

# Deploy
./scripts/deploy.sh
```

---

## 📞 Support Resources

| Resource | Link |
|----------|------|
| Vercel Docs | https://vercel.com/docs |
| Next.js Docs | https://nextjs.org/docs |
| Cloudflare Docs | https://developers.cloudflare.com |
| Tailwind Docs | https://tailwindcss.com/docs |
| Framer Motion | https://www.framer.com/motion |

---

## ✅ Final Checklist

- [ ] Local build succeeds (`npm run build`)
- [ ] Vercel deployment successful
- [ ] Custom domain added in Vercel
- [ ] Cloudflare CNAME records configured (DNS Only during SSL)
- [ ] SSL certificate issued by Vercel
- [ ] Cloudflare Proxy re-enabled (orange cloud)
- [ ] SSL/TLS set to Full (strict)
- [ ] HTTPS working (no mixed content)
- [ ] Security headers verified
- [ ] Mobile responsive tested
- [ ] Lighthouse score 90+
- [ ] Analytics connected (optional)
- [ ] Favicon loaded correctly
- [ ] OG image displays on social share

---

**🎉 Your HookMine website is now live at https://hookmine.ai**

Built with Next.js 15 + Tailwind CSS v4 + Framer Motion  
Deployed on Vercel Edge Network + Cloudflare CDN
