# Stranger Things Blockchain CTF Challenges

Two blockchain-based Capture The Flag challenges themed around the Netflix series "Stranger Things". Created for Cyber Security & Blockchain Club.

## 🎯 Challenges Overview

### Challenge 1: The Upside Down Wallet - Eleven's Cipher
**Difficulty:** Intermediate  
**Skills:** Cryptography, Blockchain Analysis, Multi-layer Decoding

Eleven has opened a portal to the Upside Down, and Will Byers' wallet has been lost. Participants must:
- Decode Eleven's psychic messages (hex → ASCII)
- Translate Christmas lights Morse code patterns
- Use the alphabet wall cipher (reversed alphabet)
- Apply Caesar cipher with shift 11 (Eleven's number)
- Reconstruct a private key and retrieve the flag

### Challenge 2: Breaking the Mind Flayer - Reentrancy Exploit
**Difficulty:** Intermediate-Advanced  
**Skills:** Smart Contract Security, Reentrancy Attacks, Solidity

The Mind Flayer has infected Hawkins through a vulnerable smart contract. Participants must:
- Identify and exploit a reentrancy vulnerability
- Deploy an attack contract
- Close 3 gates by exploiting the vulnerability
- Decode episode numbers to find character passwords
- Collect all fragments and defeat the Mind Flayer

## 📁 Project Structure

```
├── challenge1-upside-down-wallet/
│   ├── contracts/
│   │   └── UpsideDownWallet.sol
│   ├── scripts/
│   │   ├── deploy.js
│   │   ├── verify.js
│   │   └── clueGenerator.js
│   ├── public/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── app.js
│   │   ├── utils.js
│   │   └── config.js
│   └── hardhat.config.js
│
├── challenge2-mind-flayer/
│   ├── contracts/
│   │   ├── MindFlayerContract.sol
│   │   └── MindFlayerAttack.sol
│   ├── scripts/
│   │   ├── deploy.js
│   │   ├── verify.js
│   │   └── fragmentHelper.js
│   ├── public/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── app.js
│   │   ├── utils.js
│   │   └── config.js
│   └── hardhat.config.js
│
└── .kiro/specs/stranger-things-blockchain-ctf/
    ├── requirements.md
    ├── design.md
    └── tasks.md
```

## 🚀 Deployment Guide

### Prerequisites

- Node.js v16+ and npm
- MetaMask wallet
- Sepolia testnet ETH (get from faucet)
- Infura or Alchemy API key
- Etherscan API key (for verification)

### Challenge 1 Deployment

1. **Navigate to Challenge 1 directory:**
```bash
cd challenge1-upside-down-wallet
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env
# Edit .env with your keys
```

4. **Compile contracts:**
```bash
npm run compile
```

5. **Deploy to Sepolia:**
```bash
npm run deploy
```

6. **Verify on Etherscan:**
```bash
npm run verify
```

7. **Update frontend config:**
- Edit `public/config.js`
- Add deployed contract address
- Add contract ABI from `artifacts/`

8. **Deploy to Netlify:**
- Push `public/` folder to GitHub
- Connect to Netlify
- Deploy

### Challenge 2 Deployment

1. **Navigate to Challenge 2 directory:**
```bash
cd challenge2-mind-flayer
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env
# Edit .env with your keys
```

4. **Compile contracts:**
```bash
npm run compile
```

5. **Deploy to Sepolia:**
```bash
npm run deploy
```

6. **Verify on Etherscan:**
```bash
npm run verify
```

7. **Update frontend config:**
- Edit `public/config.js`
- Add deployed contract address
- Add contract ABI and attack contract bytecode

8. **Deploy to Netlify:**
- Push `public/` folder to GitHub
- Connect to Netlify
- Deploy

## 🔧 Testing Locally

### Challenge 1
```bash
cd challenge1-upside-down-wallet
npm run compile
# Open public/index.html in browser with Live Server
```

### Challenge 2
```bash
cd challenge2-mind-flayer
npm run compile
# Open public/index.html in browser with Live Server
```

## 🎓 Solution Guides

### Challenge 1 Solution
1. Connect MetaMask to Sepolia
2. Call `getElevensMessage(0)` → decode hex to "LOOK AT THE LIGHTS"
3. Call `getChristmasLights()` → convert binary to Morse → decode to "ALPHABET"
4. Call `getAlphabetWall()` → get reversed alphabet
5. Unlock gates with solutions: "LOOK AT THE LIGHTS", "ALPHABET", "ELEVEN", "WILL BYERS"
6. Get target wallet address
7. Reconstruct private key from clues
8. Import wallet to MetaMask
9. Check transaction history for flag
10. Submit flag

### Challenge 2 Solution
1. Connect MetaMask to Sepolia
2. Deploy attack contract targeting MindFlayerContract
3. Call `attack()` with 0.01 ETH → exploits reentrancy 3 times
4. Decode episode hints:
   - 010803 → Eleven
   - 020504 → Dustin
   - 030207 → Hopper
5. Call `closeGate(0, keccak256("Eleven"))`
6. Call `closeGate(1, keccak256("Dustin"))`
7. Call `closeGate(2, keccak256("Hopper"))`
8. Collect all 3 fragments
9. Call `defeatMindFlayer([fragment0, fragment1, fragment2])`
10. Submit flag

## 🏁 Flags

**Challenge 1:** `FLAG{WILL_BYERS_IS_IN_THE_UPSIDE_DOWN_1983}`  
**Challenge 2:** `FLAG{THE_MIND_FLAYER_HAS_BEEN_DEFEATED_HAWKINS_IS_SAFE}`

## ⚠️ Security Notes

- Challenge 2 contains intentional vulnerabilities for educational purposes
- Never use reentrancy patterns in production code
- Always follow checks-effects-interactions pattern
- Use OpenZeppelin's ReentrancyGuard in real contracts

## 📚 Learning Resources

- [Solidity Documentation](https://docs.soliditylang.org/)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [Reentrancy Attacks Explained](https://consensys.github.io/smart-contract-best-practices/attacks/reentrancy/)
- [Hardhat Documentation](https://hardhat.org/docs)

## 🎨 Credits

Created for Cyber Security & Blockchain Club  
Theme: Stranger Things (Netflix)  
Blockchain: Ethereum Sepolia Testnet

## 📄 License

MIT License - Educational purposes only
