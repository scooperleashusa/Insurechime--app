# Firebase Hosting + Cloudflare Setup Guide

## Overview

This guide walks through connecting `insurechimepets.com` using **Firebase Hosting** for the app and **Cloudflare** for DNS and CDN.

## Architecture

```
insurechimepets.com (Cloudflare DNS)
    ↓
Cloudflare Nameservers
    ↓
Firebase Hosting (dist folder)
    ↓
InsureChime React App
```

---

## Step 1: Firebase Project Setup

### 1.1 Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 1.2 Login to Firebase

```bash
firebase login
```

### 1.3 Initialize Firebase Hosting

```bash
firebase init hosting
```

When prompted:
- **Project:** Select your Firebase project
- **Public directory:** `dist` (Vite output folder)
- **Single-page app:** Yes (for React Router)
- **Automatic builds:** No (we'll use GitHub Actions)

### 1.4 Firebase Configuration

The `firebase.json` file has been created with:
- **Public directory:** `dist` - Vite build output
- **Single Page App rewrites:** All routes go to `/index.html`
- **Caching headers:** 
  - JS/CSS: 1 year cache
  - HTML: 1 hour cache
- **Security headers:** Content-Type, Frame-Options, XSS Protection

---

## Step 2: Build and Deploy to Firebase

### 2.1 Build Your App

```bash
npm run build
```

### 2.2 Deploy to Firebase

```bash
firebase deploy
```

This will give you a Firebase hosting URL: `https://c78df8f4d9b41fcc0d251d68cc16aed6.web.app`

### 2.3 Get Firebase Hosting Name Servers

After deployment, Firebase provides nameservers. You'll need these for Cloudflare.

---

## Step 3: Cloudflare Setup

### 3.1 Add Domain to Cloudflare

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Click **Add a Site**
3. Enter domain: `insurechimepets.com`
4. Select **Free Plan** (or paid)
5. Continue

### 3.2 Update Your Domain Registrar

Cloudflare will show you **4 nameservers**. Go to your domain registrar (GoDaddy, Namecheap, etc.) and:
1. Log in to your account
2. Find DNS/Nameserver settings for `insurechimepets.com`
3. Replace existing nameservers with Cloudflare's:
   - `anna.ns.cloudflare.com`
   - `bruce.ns.cloudflare.com`
   - (Your registrar will show the exact ones)
4. Save changes (takes 24-48 hours to fully propagate)

---

## Step 4: Custom Domain Verification

### 4.1 Add Domain to Firebase Console

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Select **Hosting** from the sidebar
3. Click **Add custom domain**
4. Enter `insurechimepets.com` and `www.insurechimepets.com`
5. Firebase will provide 2 A Records and potentially a TXT record for verification.

### 4.2 Add Records to Cloudflare

In your Cloudflare Dashboard (DNS tab) for `insurechimepets.com`:

1. **Verification (if needed)**: Add the TXT record provided by Firebase.
2. **Root Domain**: Add **A Records** pointing to the Firebase IPs (or **CNAME** if using CNAME flattening).
3. **WWW Subdomain**: Add a **CNAME** for `www` pointing to `insurechimepets.com` or your Firebase App URL (`your-project.web.app`).

---

## Step 5: Cloudflare Worker (Optional but Recommended)

The `cloudflare-worker.js` file handles the 301 redirect from `www` to root.

1. Install Wrangler: `npm install -g wrangler`
2. Login: `wrangler login`
3. Deploy: `wrangler deploy`

---

## Step 6: Final Verification

### 3.3 Add DNS Records in Cloudflare

1. Go to **DNS Management** in Cloudflare
2. Add the following records:

#### For Firebase Hosting:

**Option A: Using CNAME (Recommended)**
- **Type:** CNAME
- **Name:** `www` (or your subdomain)
- **Target:** `c78df8f4d9b41fcc0d251d68cc16aed6.web.app`
- **TTL:** Auto
- **Proxy Status:** Proxied (orange cloud)

**Option B: Using A Record (for root domain)**
- **Type:** A
- **Name:** `@` (root domain)
- **IPv4:** Get from Firebase (use CNAME instead if possible)

**Add both:**
```
www   CNAME   c78df8f4d9b41fcc0d251d68cc16aed6.web.app   (Proxied)
@     CNAME   c78df8f4d9b41fcc0d251d68cc16aed6.web.app   (Proxied)
```

### 3.4 Cloudflare SSL/TLS Settings

1. Go to **SSL/TLS** settings
2. Select **Full** or **Full (strict)** encryption mode
3. This ensures HTTPS between Cloudflare and Firebase

### 3.5 Enable HTTP to HTTPS Redirect

1. Go to **Rules** → **Page Rules** (or Redirect Rules)
2. Create rule:
   - **URL:** `http://insurechimepets.com/*`
   - **Action:** Forwarding URL
   - **Code:** 301 Permanent Redirect
   - **Destination:** `https://insurechimepets.com/$1`

Or in Rules → Page Rules:
- **URL Pattern:** `http://insurechimepets.com/*`
- **Forwarding URL** → 301 → `https://insurechimepets.com/$1`

---

## Step 4: Firebase Custom Domain Configuration

### 4.1 Connect Domain in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to **Hosting**
4. Click **Add Custom Domain**
5. Enter: `insurechimepets.com`
6. Firebase will show DNS requirements

### 4.2 Add Firebase DNS Records to Cloudflare

Firebase App Hosting requires these specific DNS records. Add them to Cloudflare:

```
Type: A
Name: www
Value: 35.219.200.6

Type: TXT
Name: www
Value: fah-claim=002-02-82802598-9de0-45bd-a9ad-5c842f30b6a6

Type: CNAME
Name: _acme-challenge_ch6d4t7ytio3ccze
Value: ef0e6dde-1d3e-4c0b-9a03-3bf40b6774ba.9.authorize.certificatemanager.goog.
```

And any A records if needed.

---

## Step 5: Verify and Test

### 5.1 DNS Propagation

Check DNS propagation:
```bash
nslookup insurechimepets.com
dig insurechimepets.com
```

### 5.2 Test HTTPS

```bash
curl -I https://insurechimepets.com
```

### 5.3 Check in Browser

Visit:
- `https://insurechimepets.com` ✅
- `https://www.insurechimepets.com` ✅
- `http://insurechimepets.com` → redirects to HTTPS ✅

---

## Step 6: Environment Configuration

Update `.env` with domain configuration:

```env
# Domain Configuration
VITE_APP_DOMAIN=insurechimepets.com
VITE_APP_URL=https://insurechimepets.com
VITE_API_BASE_URL=https://api.insurechimepets.com/v1

# Firebase Hosting
VITE_FIREBASE_PROJECT_ID=c78df8f4d9b41fcc0d251d68cc16aed6
```

---

## Step 7: Continuous Deployment

### 7.1 GitHub Actions Deployment

Create `.github/workflows/firebase-deploy.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20.x'
      - run: npm ci
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: c78df8f4d9b41fcc0d251d68cc16aed6
```

### 7.2 Get Firebase Service Account

1. Go to Firebase Console → Settings → Service Accounts
2. Click **Generate new private key**
3. Save the JSON file
4. Base64 encode it: `base64 -i service-account.json`
5. Add to GitHub Secrets as `FIREBASE_SERVICE_ACCOUNT`

---

## Troubleshooting

### DNS Not Resolving
- Wait 24-48 hours for propagation
- Check nameservers with: `nslookup -type=ns insurechimepets.com`

### HTTPS Certificate Issues
- Ensure SSL/TLS is set to "Full" in Cloudflare
- Check DNS records are properly added
- Clear Cloudflare cache if needed

### App Not Loading
- Check Firebase hosting deployment succeeded
- Verify DNS records in Cloudflare
- Check browser console for CORS errors

### Cloudflare Blocking Requests
- Disable security checks for your API domain
- Go to Security → WAF → Rule Sets
- Add exceptions if needed

---

## Security Best Practices

1. **Enable Cloudflare DDoS Protection** ✓
2. **Set Security Level to High** in Cloudflare
3. **Enable Bot Fight Mode** for protection
4. **Use Firebase Security Rules** for data access
5. **Enable HTTPS Everywhere** (done)
6. **Add HSTS Headers** in firebase.json (included)
7. **Enable 2FA** on both Firebase and Cloudflare accounts

---

## Performance Optimization

### Cloudflare Caching
- **Page Rules** to cache HTML, JS, CSS
- **Rocket Loader** for JavaScript optimization
- **Minification** enabled

### Firebase Performance
- **Content delivery** via Firebase CDN
- **Gzip compression** (automatic)
- **Cache headers** configured in firebase.json

### Monitoring
- Firebase Console → Analytics
- Cloudflare Dashboard → Analytics
- Google Analytics integration (in app)

---

## Deployment Checklist

- [ ] Firebase project created and configured
- [ ] App builds successfully (`npm run build`)
- [ ] Domain registered
- [ ] Cloudflare account created
- [ ] Domain added to Cloudflare
- [ ] Nameservers updated at registrar
- [ ] DNS records added (CNAME, TXT)
- [ ] SSL/TLS configured
- [ ] HTTP→HTTPS redirect enabled
- [ ] Firebase custom domain connected
- [ ] DNS propagated and verified
- [ ] App accessible via HTTPS
- [ ] GitHub Actions deployment working
- [ ] Environment variables configured

---

## Useful Commands

```bash
# Build and deploy
npm run build
firebase deploy

# Check Firebase hosting status
firebase hosting:sites

# View deployment logs
firebase hosting:log

# Test Firebase locally
firebase emulators:start

# Check DNS
nslookup insurechimepets.com
dig insurechimepets.com +short
```

---

## References

- [Firebase Hosting Docs](https://firebase.google.com/docs/hosting)
- [Cloudflare Setup Guide](https://developers.cloudflare.com/fundamentals/setup/)
- [Cloudflare DNS Records](https://developers.cloudflare.com/dns/manage-dns-records/)
- [Firebase Custom Domains](https://firebase.google.com/docs/hosting/custom-domain)

---

**Your app is now live on insurechimepets.com!** 🎉
