# 🚀 Quick Start Guide

## Deploy Both Challenges in 10 Minutes

### Step 1: Install Netlify CLI (1 minute)
```bash
npm install -g netlify-cli
```

### Step 2: Login to Netlify (1 minute)
```bash
netlify login
```
This will open your browser. Login with your Netlify account.

### Step 3: Deploy Challenge 1 (3 minutes)
```bash
cd challenge1-upside-down-wallet
netlify deploy --dir=public --prod
```

When prompted:
- **Create & configure a new site?** → Yes
- **Team:** → Select your team
- **Site name:** → `stranger-things-upside-down` (or your choice)

Save the URL that appears!

### Step 4: Deploy Challenge 2 (3 minutes)
```bash
cd ../challenge2-mind-flayer
netlify deploy --dir=public --prod
```

When prompted:
- **Create & configure a new site?** → Yes
- **Team:** → Select your team
- **Site name:** → `stranger-things-mind-flayer` (or your choice)

Save the URL that appears!

### Step 5: Test Your Sites (2 minutes)

**Challenge 1:**
1. Open the URL in your browser
2. Click "Connect MetaMask"
3. Verify the page loads correctly

**Challenge 2:**
1. Open the URL in your browser
2. Click "Connect MetaMask"
3. Verify the page loads correctly

## ✅ Done!

Your challenges are now live! 

**Note:** The smart contracts aren't deployed yet, so contract interactions won't work. To fully deploy:

1. Get Sepolia ETH from a faucet
2. Deploy smart contracts (see README.md)
3. Update config.js files with contract addresses
4. Redeploy to Netlify

## 🎯 Your Live URLs

**Challenge 1:** https://________.netlify.app  
**Challenge 2:** https://________.netlify.app

Share these with your club members!

## 📚 Next Steps

- [ ] Deploy smart contracts to Sepolia
- [ ] Update frontend configs
- [ ] Redeploy to Netlify
- [ ] Test complete flow
- [ ] Share with participants

## 💡 Tips

- **Free tier:** Netlify's free tier is perfect for CTF challenges
- **Auto-deploy:** Connect to GitHub for automatic deployments
- **Custom domains:** Add your own domain in Netlify dashboard
- **HTTPS:** Netlify provides free HTTPS automatically

## ❓ Need Help?

Check these files:
- `NETLIFY_DEPLOYMENT_GUIDE.md` - Detailed deployment guide
- `DEPLOYMENT_CHECKLIST.md` - Complete deployment checklist
- `README.md` - Full project documentation
