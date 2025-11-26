# Netlify Deployment Guide

## 📋 Prerequisites

Before deploying to Netlify, you need:
- [ ] GitHub account
- [ ] Netlify account (free tier is fine)
- [ ] Git installed on your computer
- [ ] Smart contracts deployed to Sepolia (optional for initial deployment)

## 🚀 Deployment Steps

### Option 1: Deploy via Netlify CLI (Recommended for Quick Testing)

#### 1. Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### 2. Login to Netlify
```bash
netlify login
```

#### 3. Deploy Challenge 1
```bash
cd challenge1-upside-down-wallet
netlify deploy --dir=public
```

Follow the prompts:
- Create & configure a new site? **Yes**
- Team: Select your team
- Site name: `stranger-things-upside-down-wallet` (or your choice)

For production deployment:
```bash
netlify deploy --dir=public --prod
```

#### 4. Deploy Challenge 2
```bash
cd ../challenge2-mind-flayer
netlify deploy --dir=public
```

Follow the prompts:
- Create & configure a new site? **Yes**
- Team: Select your team
- Site name: `stranger-things-mind-flayer` (or your choice)

For production deployment:
```bash
netlify deploy --dir=public --prod
```

### Option 2: Deploy via GitHub + Netlify (Recommended for Production)

#### Step 1: Create GitHub Repositories

**For Challenge 1:**
```bash
cd challenge1-upside-down-wallet
git init
git add .
git commit -m "Initial commit: Upside Down Wallet CTF Challenge"
```

Create a new repository on GitHub named `stranger-things-challenge1` and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/stranger-things-challenge1.git
git branch -M main
git push -u origin main
```

**For Challenge 2:**
```bash
cd ../challenge2-mind-flayer
git init
git add .
git commit -m "Initial commit: Mind Flayer CTF Challenge"
```

Create a new repository on GitHub named `stranger-things-challenge2` and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/stranger-things-challenge2.git
git branch -M main
git push -u origin main
```

#### Step 2: Connect to Netlify

1. **Go to Netlify Dashboard**
   - Visit https://app.netlify.com/
   - Click "Add new site" → "Import an existing project"

2. **Connect GitHub**
   - Click "GitHub"
   - Authorize Netlify to access your repositories
   - Select your repository (e.g., `stranger-things-challenge1`)

3. **Configure Build Settings**
   - **Branch to deploy:** `main`
   - **Build command:** Leave empty (or `echo 'Static site'`)
   - **Publish directory:** `public`
   - Click "Deploy site"

4. **Repeat for Challenge 2**
   - Follow the same steps for the second repository

#### Step 3: Configure Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain (e.g., `upside-down.yourdomain.com`)
4. Follow DNS configuration instructions

### Option 3: Manual Drag & Drop (Easiest for Testing)

1. **Go to Netlify Dashboard**
   - Visit https://app.netlify.com/drop

2. **Drag and Drop**
   - Open your file explorer
   - Navigate to `challenge1-upside-down-wallet/public/`
   - Drag the entire `public` folder to the Netlify drop zone
   - Wait for deployment to complete

3. **Repeat for Challenge 2**
   - Drag `challenge2-mind-flayer/public/` folder

## ⚙️ Post-Deployment Configuration

### Update Contract Addresses

After deploying your smart contracts to Sepolia, you need to update the frontend:

**For Challenge 1:**
1. Edit `challenge1-upside-down-wallet/public/config.js`
2. Update `CONTRACT_ADDRESS` with your deployed address
3. Update `CONTRACT_ABI` with the ABI from artifacts
4. Redeploy to Netlify

**For Challenge 2:**
1. Edit `challenge2-mind-flayer/public/config.js`
2. Update `CONTRACT_ADDRESS` with your deployed address
3. Update `MINDFLAYER_ABI` with the ABI from artifacts
4. Update `ATTACK_BYTECODE` with compiled bytecode
5. Redeploy to Netlify

### Redeploy After Changes

**Via CLI:**
```bash
cd challenge1-upside-down-wallet
netlify deploy --dir=public --prod
```

**Via GitHub:**
```bash
git add .
git commit -m "Update contract address"
git push
```
(Netlify will auto-deploy)

**Via Drag & Drop:**
- Just drag the updated `public` folder again

## 🧪 Testing Your Deployment

### Challenge 1 Testing Checklist
- [ ] Visit your Netlify URL
- [ ] Page loads without errors
- [ ] Styles are applied correctly
- [ ] Click "Connect MetaMask"
- [ ] MetaMask popup appears
- [ ] Connect to Sepolia network
- [ ] Wallet address displays
- [ ] Try loading a clue
- [ ] Check browser console for errors

### Challenge 2 Testing Checklist
- [ ] Visit your Netlify URL
- [ ] Page loads without errors
- [ ] Styles are applied correctly
- [ ] Click "Connect MetaMask"
- [ ] MetaMask popup appears
- [ ] Connect to Sepolia network
- [ ] Wallet address displays
- [ ] View contract source code
- [ ] Check browser console for errors

## 🔧 Troubleshooting

### Issue: "Failed to load resource" errors
**Solution:** Check that all file paths in HTML are relative (no leading `/`)

### Issue: MetaMask not connecting
**Solution:** 
- Ensure you're using HTTPS (Netlify provides this automatically)
- Check browser console for errors
- Verify MetaMask is installed

### Issue: Contract interactions fail
**Solution:**
- Verify contract address in config.js is correct
- Check that you're on Sepolia network
- Ensure contract is deployed and verified on Etherscan

### Issue: Styles not loading
**Solution:**
- Check that `styles.css` is in the `public` folder
- Verify the link tag in HTML points to correct path
- Clear browser cache

### Issue: "Network Error" when calling contract
**Solution:**
- Verify you're connected to Sepolia testnet
- Check that contract address is correct
- Ensure you have Sepolia ETH in your wallet

## 📊 Netlify Dashboard Features

### Useful Features:
- **Deploy logs:** See what happened during deployment
- **Functions:** Add serverless functions if needed
- **Forms:** Collect participant feedback
- **Analytics:** Track site visits
- **Environment variables:** Store sensitive config (not needed for this project)

## 🎯 Final Checklist

Before sharing with participants:

- [ ] Both sites deployed successfully
- [ ] Custom domains configured (if using)
- [ ] Contract addresses updated in config
- [ ] Tested wallet connection on both sites
- [ ] Tested contract interactions
- [ ] Verified on mobile devices
- [ ] Checked browser console for errors
- [ ] Prepared support documentation
- [ ] Shared Sepolia faucet links with participants

## 📝 Your Deployment URLs

After deployment, save your URLs here:

**Challenge 1 (Upside Down Wallet):**
- Netlify URL: `https://________.netlify.app`
- Custom Domain: `________________` (if applicable)

**Challenge 2 (Mind Flayer):**
- Netlify URL: `https://________.netlify.app`
- Custom Domain: `________________` (if applicable)

## 🎉 You're Ready!

Once both challenges are deployed and tested, share the URLs with your club members and let the CTF begin!

**Need help?** Check Netlify's documentation: https://docs.netlify.com/
