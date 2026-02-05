#!/bin/bash

# DNS Setup Helper for InsureChime
# Domain: insurechimepets.com & www.insurechimepets.com

echo "--------------------------------------------------"
echo "InsureChime Domain Connection Helper"
echo "Domain: insurechimepets.com"
echo "Cloudflare Zone ID: 6b861ea059ef5162e22df6a87ea17d77"
echo "--------------------------------------------------"

echo "Step 1: Firebase Hosting Setup"
echo "1. Go to Firebase Console > Hosting"
echo "2. Click 'Add custom domain'"
echo "3. Enter: insurechimepets.com"
echo "4. Copy the A records (IP addresses) provided by Firebase"
echo ""

echo "Step 2: Cloudflare DNS Configuration"
echo "1. Login to Cloudflare > Select insurechimepets.com"
echo "2. Go to DNS settings"
echo "3. Add these records (App Hosting):"
echo "   TYPE  | NAME                             | CONTENT"
echo "   A     | www                              | 35.219.200.6"
echo "   TXT   | www                              | fah-claim=002-02-82802598-9de0-45bd-a9ad-5c842f30b6a6"
echo "   CNAME | _acme-challenge_ch6d4t7ytio3ccze | ef0e6dde-1d3e-4c0b-9a03-3bf40b6774ba.9.authorize.certificatemanager.goog."
echo ""
echo "4. For Step 2 verification, ensure 'Proxy status' is 'DNS Only' (Grey Cloud)."
echo ""

echo "Step 3: SSL/TLS Settings in Cloudflare"
echo "1. Go to SSL/TLS > Overview"
echo "2. Set encryption mode to 'Full' or 'Full (strict)'"
echo ""

echo "Step 4: Deploy Cloudflare Worker (Redirects www to root)"
echo "1. Run: npx wrangler deploy"
echo ""

echo "Verification:"
echo "Once propagated, you can test with:"
echo "curl -I https://www.insurechimepets.com"
echo "dig TXT www.insurechimepets.com"
echo "--------------------------------------------------"
