# Deployment Checklist

## ✅ Pre-Deployment

- [ ] Node.js v16+ installed
- [ ] MetaMask installed and configured
- [ ] Sepolia testnet ETH obtained (at least 0.5 ETH)
- [ ] Infura/Alchemy API key ready
- [ ] Etherscan API key ready
- [ ] GitHub account for Netlify deployment
- [ ] Netlify account created

## 📋 Challenge 1: The Upside Down Wallet

### Smart Contract Deployment
- [ ] Navigate to `challenge1-upside-down-wallet/`
- [ ] Run `npm install`
- [ ] Create `.env` file with:
  - SEPOLIA_RPC_URL
  - PRIVATE_KEY
  - ETHERSCAN_API_KEY
- [ ] Run `npm run compile`
- [ ] Run `npm run deploy`
- [ ] Save contract address from output
- [ ] Save target wallet address and private key
- [ ] Save flag from output
- [ ] Run `npm run verify`
- [ ] Confirm contract verified on Etherscan

### Frontend Configuration
- [ ] Open `public/config.js`
- [ ] Update `CONTRACT_ADDRESS` with deployed address
- [ ] Copy ABI from `artifacts/contracts/UpsideDownWallet.sol/UpsideDownWallet.json`
- [ ] Update `CONTRACT_ABI` in config.js
- [ ] Update `FLAG_HASH` with correct hash
- [ ] Test locally with Live Server

### Netlify Deployment
- [ ] Create new GitHub repository
- [ ] Push `public/` folder to repository
- [ ] Connect repository to Netlify
- [ ] Set build settings (if needed)
- [ ] Deploy site
- [ ] Test live site with MetaMask
- [ ] Verify wallet connection works
- [ ] Verify contract interactions work
- [ ] Test complete solution flow

### Documentation
- [ ] Save deployment info from `deployment-info.json`
- [ ] Document contract address
- [ ] Document target wallet details
- [ ] Document flag
- [ ] Create solution guide for admins

## 📋 Challenge 2: The Mind Flayer

### Smart Contract Deployment
- [ ] Navigate to `challenge2-mind-flayer/`
- [ ] Run `npm install`
- [ ] Create `.env` file with:
  - SEPOLIA_RPC_URL
  - PRIVATE_KEY
  - ETHERSCAN_API_KEY
- [ ] Run `npm run compile`
- [ ] Run `npm run deploy` (deploys with 0.1 ETH)
- [ ] Save contract address from output
- [ ] Save flag from output
- [ ] Save password hashes from output
- [ ] Run `npm run verify`
- [ ] Confirm contract verified on Etherscan

### Frontend Configuration
- [ ] Open `public/config.js`
- [ ] Update `CONTRACT_ADDRESS` with deployed address
- [ ] Copy MindFlayer ABI from artifacts
- [ ] Copy Attack contract bytecode from artifacts
- [ ] Update `MINDFLAYER_ABI` in config.js
- [ ] Update `ATTACK_BYTECODE` in config.js
- [ ] Update `FLAG_HASH` with correct hash
- [ ] Test locally with Live Server

### Netlify Deployment
- [ ] Create new GitHub repository
- [ ] Push `public/` folder to repository
- [ ] Connect repository to Netlify
- [ ] Set build settings (if needed)
- [ ] Deploy site
- [ ] Test live site with MetaMask
- [ ] Verify wallet connection works
- [ ] Verify attack contract deployment works
- [ ] Test reentrancy exploit
- [ ] Test complete solution flow

### Documentation
- [ ] Save deployment info from `deployment-info.json`
- [ ] Document contract address
- [ ] Document fragment hints and passwords
- [ ] Document flag
- [ ] Create solution guide for admins

## 🧪 Testing

### Challenge 1 Testing
- [ ] Connect wallet to Sepolia
- [ ] Load first clue successfully
- [ ] Decode hex to ASCII works
- [ ] Christmas lights load correctly
- [ ] Morse code decodes properly
- [ ] Alphabet wall displays
- [ ] Gate unlocking works
- [ ] All 4 gates can be unlocked
- [ ] Target wallet reveals after completion
- [ ] Flag submission validates correctly

### Challenge 2 Testing
- [ ] Connect wallet to Sepolia
- [ ] Contract source code displays
- [ ] Attack contract deploys successfully
- [ ] Reentrancy exploit works (3 gates closed)
- [ ] Fragment collection works with passwords
- [ ] All 3 fragments can be collected
- [ ] defeatMindFlayer() returns flag
- [ ] Flag submission validates correctly

## 📊 Post-Deployment

### Monitoring
- [ ] Monitor contract on Etherscan
- [ ] Check contract balance
- [ ] Monitor participant interactions
- [ ] Track completion rates

### Support
- [ ] Prepare hint system
- [ ] Create FAQ document
- [ ] Set up support channel
- [ ] Prepare solution walkthrough

### Backup
- [ ] Backup all deployment info
- [ ] Backup private keys securely
- [ ] Backup contract source code
- [ ] Backup frontend code

## 🎯 Launch Day

- [ ] Announce challenge URLs
- [ ] Share Sepolia faucet links
- [ ] Provide MetaMask setup guide
- [ ] Monitor for issues
- [ ] Be ready to provide hints
- [ ] Track first solvers

## 📝 Notes

**Important Addresses:**
- Challenge 1 Contract: _______________
- Challenge 1 Target Wallet: _______________
- Challenge 2 Contract: _______________

**Important Links:**
- Challenge 1 Website: _______________
- Challenge 2 Website: _______________
- Sepolia Faucet: https://sepoliafaucet.com/
- Etherscan Sepolia: https://sepolia.etherscan.io/

**Flags:**
- Challenge 1: `FLAG{WILL_BYERS_IS_IN_THE_UPSIDE_DOWN_1983}`
- Challenge 2: `FLAG{THE_MIND_FLAYER_HAS_BEEN_DEFEATED_HAWKINS_IS_SAFE}`

## ⚠️ Troubleshooting

### Common Issues

**"Insufficient funds" error:**
- Get more Sepolia ETH from faucet
- Ensure wallet has at least 0.1 ETH

**"Wrong network" error:**
- Switch MetaMask to Sepolia testnet
- Add Sepolia network if not present

**Contract interaction fails:**
- Check contract address in config
- Verify ABI is correct
- Check Etherscan for contract status

**Reentrancy exploit doesn't work:**
- Ensure attack contract is deployed correctly
- Check contract has enough ETH (0.03+ ETH needed)
- Verify fallback/receive function in attack contract

## 🎉 Success Criteria

- [ ] Both contracts deployed and verified
- [ ] Both websites live on Netlify
- [ ] All functionality tested end-to-end
- [ ] Documentation complete
- [ ] Support materials ready
- [ ] Monitoring in place
- [ ] Ready for participants!
