# Quick Setup: Firebase Hosting + Cloudflare

## TL;DR - Quick Steps

### 1. Firebase CLI Setup (2 min)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting  # Select dist folder, yes for SPA
```

### 2. Build & Deploy (2 min)
```bash
npm run build
firebase deploy
```

### 3. Cloudflare Setup (5 min)
- Go to [Cloudflare](https://dash.cloudflare.com)
- Add site: `insurechimepets.com`
- Note the 4 nameservers

### 4. Update Domain Registrar (1 min)
- Go to your registrar (GoDaddy, Namecheap, etc.)
- Replace nameservers with Cloudflare's
- Wait 24-48 hours

### 5. Add DNS Records in Cloudflare (2 min)
```
CNAME: www      → your-project.web.app
CNAME: @        → your-project.web.app
```

### 6. Verify (1 min)
```bash
nslookup insurechimepets.com
curl -I https://insurechimepets.com
```

---

## GitHub Actions Auto-Deploy

### Add Secrets to GitHub

1. Go to **Settings → Secrets and variables → Actions**

2. Add `FIREBASE_SERVICE_ACCOUNT`:
   ```bash
   # Get from Firebase Console → Settings → Service Accounts
   # Generate new private key and base64 encode:
   base64 -i service-account.json | pbcopy
   ```

3. Add `FIREBASE_PROJECT_ID`:
   ```
   your-firebase-project-id
   ```

Now every push to `main` auto-deploys! ✨

---

## Full Guide
See [FIREBASE_CLOUDFLARE_SETUP.md](./FIREBASE_CLOUDFLARE_SETUP.md) for complete instructions.
