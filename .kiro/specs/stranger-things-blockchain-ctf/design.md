# Design Document

## Overview

This document outlines the technical design for two blockchain-based CTF challenges themed around Stranger Things. Each challenge will be a standalone website hosted on Netlify, featuring interactive Web3 puzzles with moderate difficulty. The challenges combine blockchain technology, smart contracts, and Stranger Things narrative elements to create an engaging CTF experience.

### Challenge 1: The Upside Down Wallet - Eleven's Cipher
A multi-layered cryptography challenge where participants must decode Eleven's psychic messages hidden across multiple blockchain transactions, use Morse code from the Christmas lights scene, and solve a cipher based on the show's alphabet wall to reconstruct a private key.

### Challenge 2: Breaking the Demogorgon Contract - The Mind Flayer's Weakness
A smart contract security challenge involving reentrancy vulnerability where participants must exploit the contract multiple times in sequence (like the show's layered Upside Down), decode hexadecimal messages that reference episode numbers and timestamps, and perform a multi-step exploit to extract the flag.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Netlify Hosting                          │
│  ┌──────────────────────┐    ┌──────────────────────┐      │
│  │  Challenge 1 Website │    │  Challenge 2 Website │      │
│  │  (Upside Down)       │    │  (Demogorgon)        │      │
│  └──────────┬───────────┘    └──────────┬───────────┘      │
└─────────────┼──────────────────────────┼──────────────────┘
              │                           │
              │ Web3.js/Ethers.js         │ Web3.js/Ethers.js
              │                           │
┌─────────────┼──────────────────────────┼──────────────────┐
│             │   Ethereum Test Network   │                  │
│  ┌──────────▼───────────┐    ┌─────────▼──────────┐       │
│  │  Upside Down Wallet  │    │  Demogorgon        │       │
│  │  Smart Contract      │    │  Smart Contract    │       │
│  └──────────────────────┘    └────────────────────┘       │
└─────────────────────────────────────────────────────────────┘
              │                           │
              │                           │
         ┌────▼────┐                 ┌───▼────┐
         │ Wallet  │                 │ Wallet │
         │ (User)  │                 │ (User) │
         └─────────┘                 └────────┘
```

### Technology Stack

**Frontend (Both Challenges):**
- HTML5, CSS3, JavaScript
- Web3.js or Ethers.js for blockchain interaction
- Wallet connection: MetaMask integration
- Static site generation for Netlify deployment

**Smart Contracts:**
- Solidity ^0.8.0
- Hardhat for development and deployment
- OpenZeppelin libraries for standard implementations

**Blockchain Network:**
- Ethereum Sepolia testnet (recommended for stability)
- Alternative: Goerli testnet

**Deployment:**
- Netlify for frontend hosting
- Hardhat scripts for smart contract deployment

## Components and Interfaces

### Challenge 1: The Upside Down Wallet

#### Frontend Components

**1. Landing Page Component**
- Stranger Things themed UI with Upside Down aesthetics
- Challenge narrative and instructions
- Wallet connection button
- Progress indicator

**2. Clue Display Component**
- Shows encrypted clues and hints
- Displays contract address and relevant transaction data
- Interactive elements to query blockchain data

**3. Wallet Interaction Component**
- Interface to input reconstructed private key
- Display wallet balance and transaction history
- Flag extraction interface

**4. Flag Submission Component**
- Input field for flag submission
- Validation feedback
- Success animation with Stranger Things theme

#### Smart Contract: UpsideDownWallet.sol

**Purpose:** Store encrypted clues and the flag in a way that requires participants to decode blockchain data.

**Key Functions:**
```solidity
// Returns encoded clue fragments with Stranger Things references
function getElevensMessage(uint256 messageId) public view returns (bytes32)

// Returns Morse code pattern (Christmas lights scene reference)
function getChristmasLights() public view returns (uint256[] memory)

// Requires solving previous clue to unlock next
function unlockGate(uint256 gateNumber, bytes32 solution) public returns (bool)

// Returns alphabet wall cipher hint
function getAlphabetWall() public view returns (string memory)

// Emits events with episode-based timestamps
event PortalOpened(uint256 indexed episode, uint256 timestamp, bytes32 clueHash)
event GateUnlocked(address indexed solver, uint256 gateNumber)
```

**Puzzle Mechanism:**
1. Contract stores clue fragments encoded in multiple layers (hex → base64 → Morse code)
2. Clues reference specific Stranger Things episodes and scenes
3. Past transactions contain Morse code patterns (dots/dashes as 0s/1s) referencing the Christmas lights scene
4. Participants must use the Stranger Things alphabet wall cipher (A=1, B=2... but with Upside Down twist)
5. Contract emits events with timestamps that correspond to episode runtimes containing hints
6. Final clue requires combining decoded fragments with a Caesar cipher shift based on Eleven's birthday (011)
7. The target wallet contains the flag encoded in transaction input data

**Increased Difficulty Elements:**
- Multi-layer encoding requiring 3-4 decoding steps
- Stranger Things knowledge provides hints (episode numbers, character birthdays)
- Morse code pattern recognition from transaction data
- Custom cipher based on the show's alphabet wall
- Time-based clues in event timestamps
- Requires blockchain analysis skills (reading past transactions, events)

#### Data Flow

```
User connects wallet → Reads contract clues → Decodes clues →
Reconstructs private key → Accesses target wallet →
Finds flag in transaction data → Submits flag → Success
```

### Challenge 2: Breaking the Demogorgon Contract

#### Frontend Components

**1. Landing Page Component**
- Demogorgon themed UI with dark, ominous aesthetics
- Challenge narrative framing the contract as a creature to defeat
- Wallet connection button
- Contract source code display

**2. Contract Analysis Component**
- Displays Demogorgon contract source code
- Shows contract address and ABI
- Interactive contract function caller
- Transaction history viewer

**3. Exploit Interface Component**
- Custom transaction builder
- Parameter input fields for function calls
- Gas estimation and transaction status
- Event log viewer

**4. Flag Submission Component**
- Input field for flag submission
- Validation feedback
- Victory animation with Stranger Things theme

#### Smart Contract: DemogorgonContract.sol

**Purpose:** A vulnerable smart contract that participants must exploit to retrieve the flag.

**Vulnerability Type:** Reentrancy with Multi-Step Exploit (intermediate-advanced difficulty)

**Key Functions:**
```solidity
// Vulnerable function that can be reentered
function enterUpsideDown() public payable

// Callback that gets called during reentrancy
function onPortalEnter() external

// Must be called in specific sequence (like closing gates in the show)
function closeGate(uint256 gateNumber, bytes32 password) public

// Reveals partial flag after each successful exploit
function getMindFlayerFragment(uint256 fragmentId) public view returns (bytes32)

// Final function requiring all fragments
function defeatMindFlayer(bytes32[] memory fragments) public returns (string memory)

// State tracking exploit progress
mapping(address => uint256) public gatesClosed
mapping(address => bool) public inUpsideDown

// Events with encoded hints
event PortalEntered(address indexed explorer, uint256 depth)
event GateClosed(address indexed closer, uint256 gateNumber, bytes32 hint)
event MindFlayerWeakened(uint256 fragmentsCollected)
```

**Puzzle Mechanism:**
1. Contract has a reentrancy vulnerability in `enterUpsideDown()` function
2. Participants must exploit it multiple times (3 times, representing 3 gates from the show)
3. Each successful reentry closes a "gate" and reveals a fragment of the flag
4. Fragments are encoded in hexadecimal that translates to episode numbers
5. Episode numbers provide hints for passwords needed in `closeGate()` function
6. Passwords are hashes of Stranger Things character names
7. Must collect all fragments in correct order to call `defeatMindFlayer()`
8. Final flag is revealed only when all fragments are combined correctly

**Increased Difficulty Elements:**
- Requires understanding and exploiting reentrancy vulnerability
- Multi-step exploit process (not just one function call)
- Must maintain state across multiple transactions
- Fragments must be collected in specific order
- Requires decoding hex to episode numbers
- Passwords based on character names (Stranger Things knowledge helps)
- Must write a custom attack contract to exploit reentrancy
- Final assembly of fragments requires correct ordering

#### Data Flow

```
User connects wallet → Reads contract source → Identifies vulnerability →
Calls vulnerable function → Manipulates state →
Calls flag reveal function → Retrieves flag → Submits flag → Success
```

## Data Models

### Frontend Configuration (config.js)

```javascript
const config = {
  networkId: 11155111, // Sepolia
  networkName: "Sepolia",
  rpcUrl: "https://sepolia.infura.io/v3/YOUR_KEY",
  contractAddress: "0x...",
  contractABI: [...],
  correctFlag: "FLAG{...}", // Hashed for validation
  theme: {
    primaryColor: "#8B0000",
    secondaryColor: "#000000",
    accentColor: "#FF0000"
  }
}
```

### Smart Contract Data Structures

**Challenge 1: UpsideDownWallet**
```solidity
struct Clue {
    bytes32 encodedData;
    string hint;
    bool isRevealed;
}

mapping(uint256 => Clue) public clues;
uint256 public totalClues;
address public targetWallet;
```

**Challenge 2: DemogorgonContract**
```solidity
struct DemogorgonState {
    uint256 strength;
    bool isDefeated;
    address defeatedBy;
}

DemogorgonState public demogorgon;
mapping(address => bool) public hasWeakness;
string private flag;
```

## Error Handling

### Frontend Error Handling

**Wallet Connection Errors:**
- No wallet detected: Display MetaMask installation instructions
- Wrong network: Prompt user to switch to Sepolia
- Connection rejected: Show retry button

**Transaction Errors:**
- Insufficient funds: Display faucet links for testnet ETH
- Transaction failed: Show error message with reason
- Gas estimation failed: Provide manual gas input option

**Validation Errors:**
- Incorrect flag: Display "Try again" message with hint
- Invalid input: Show format requirements
- Network timeout: Retry mechanism

### Smart Contract Error Handling

```solidity
// Custom errors for gas efficiency
error InvalidClueId();
error DemogorgonNotWeakened();
error AlreadyDefeated();
error UnauthorizedAccess();

// Require statements with clear messages
require(clueId < totalClues, "Invalid clue ID");
require(!demogorgon.isDefeated, "Demogorgon already defeated");
```

## Testing Strategy

### Smart Contract Testing

**Unit Tests (Hardhat + Chai):**
- Test all contract functions individually
- Verify clue encoding/decoding
- Test vulnerability exploitation paths
- Verify flag reveal conditions
- Test access control mechanisms

**Integration Tests:**
- Test complete puzzle solving flow
- Verify event emissions
- Test edge cases and error conditions

**Test Coverage Goals:**
- Minimum 90% code coverage
- All critical paths tested
- All error conditions tested

### Frontend Testing

**Manual Testing Checklist:**
- Wallet connection on different browsers
- Contract interaction with various wallets
- UI responsiveness on mobile and desktop
- Flag submission and validation
- Error message display
- Theme and styling consistency

**User Flow Testing:**
- Complete puzzle solving from start to finish
- Test with fresh wallet (no prior knowledge)
- Verify hints are helpful
- Ensure moderate difficulty is maintained

## Deployment Strategy

### Smart Contract Deployment

**Deployment Script (Hardhat):**
```javascript
// deploy-challenge1.js
async function main() {
  const UpsideDownWallet = await ethers.getContractFactory("UpsideDownWallet");
  
  // Deploy with constructor parameters
  const contract = await UpsideDownWallet.deploy(
    targetWalletAddress,
    encodedClues
  );
  
  await contract.deployed();
  console.log("UpsideDownWallet deployed to:", contract.address);
  
  // Verify on Etherscan
  await hre.run("verify:verify", {
    address: contract.address,
    constructorArguments: [targetWalletAddress, encodedClues]
  });
}
```

**Deployment Steps:**
1. Configure Hardhat with Sepolia network
2. Fund deployer wallet with testnet ETH
3. Run deployment script
4. Verify contract on Etherscan
5. Update frontend config with contract address
6. Test contract functions manually

### Frontend Deployment (Netlify)

**Build Configuration:**
```toml
# netlify.toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Deployment Steps:**
1. Build static site locally
2. Test locally with deployed contracts
3. Push to GitHub repository
4. Connect repository to Netlify
5. Configure environment variables
6. Deploy to Netlify
7. Test live site with MetaMask

### Environment Variables

**Challenge 1:**
- `VITE_CONTRACT_ADDRESS_CHALLENGE1`
- `VITE_NETWORK_ID`
- `VITE_FLAG_HASH` (for validation)

**Challenge 2:**
- `VITE_CONTRACT_ADDRESS_CHALLENGE2`
- `VITE_NETWORK_ID`
- `VITE_FLAG_HASH` (for validation)

## Security Considerations

### Smart Contract Security

**Challenge 1:**
- Clues should not reveal private key directly
- Use proper encoding to prevent easy decoding
- No sensitive data in constructor parameters
- Events should not leak full solution

**Challenge 2:**
- Vulnerability should be intentional and controlled
- No unintended vulnerabilities
- Flag should not be readable from storage directly
- Proper access control on non-puzzle functions

### Frontend Security

- Flag validation done via hash comparison
- No hardcoded private keys
- Secure RPC endpoint usage
- Input sanitization for user inputs
- No sensitive data in client-side code

## Theming and User Experience

### Visual Design

**Challenge 1: Upside Down Wallet**
- Color scheme: Dark reds, blacks, and grays
- Typography: 1980s style fonts
- Background: Upside Down particle effects
- Animations: Flickering lights, static effects
- Sound effects (optional): Ambient Upside Down sounds

**Challenge 2: Demogorgon Contract**
- Color scheme: Dark greens, blacks, and blood red
- Typography: Ominous, bold fonts
- Background: Dark forest or laboratory setting
- Animations: Pulsing effects, shadow movements
- Sound effects (optional): Demogorgon growls

### Narrative Elements

**Challenge 1 Story:**
"November 6, 1983. Eleven has opened a portal to the Upside Down, and Will Byers' secret wallet containing crucial information about Hawkins Lab has been lost in the parallel dimension. The wallet's private key has been shattered into fragments and scattered across the blockchain, encoded in Eleven's psychic messages. 

Joyce Byers used Christmas lights to communicate with Will using Morse code. The blockchain contains similar patterns in transaction data. The alphabet wall that Joyce painted - where Will spelled out messages - holds the key to the final cipher. 

You must:
1. Decode Eleven's messages from the smart contract
2. Translate the Morse code patterns from past transactions
3. Use the alphabet wall cipher with an Upside Down twist
4. Apply a Caesar shift based on Eleven's birthday (011)
5. Reconstruct the private key and retrieve the flag before the Mind Flayer finds it."

**Challenge 2 Story:**
"The Mind Flayer has infected Hawkins through a vulnerable smart contract. Like in Season 3, there are multiple gates that must be closed in sequence to weaken it. The Russians discovered that the Mind Flayer's presence can be exploited through a reentrancy flaw in the Upside Down's dimensional fabric.

Dr. Brenner's notes reveal that the Mind Flayer's consciousness is fragmented across three layers of the Upside Down. Each time you successfully exploit the dimensional reentrancy, you close one gate and collect a fragment of the secret flag. But be warned - the fragments are encoded with episode numbers, and you'll need to know your Stranger Things lore to decode the passwords.

You must:
1. Identify the reentrancy vulnerability in the contract
2. Write an attack contract to exploit it three times
3. Close each gate in sequence (like Eleven did in the show)
4. Decode the hexadecimal fragments to reveal episode numbers
5. Use character names as passwords to unlock each gate
6. Combine all fragments in the correct order to defeat the Mind Flayer and claim the flag."

### Success Messages

**Challenge 1:**
- "Friends don't lie... and neither do you! Flag captured!"
- "You've closed the gate and retrieved the wallet!"

**Challenge 2:**
- "The Demogorgon has been defeated! Hawkins is safe!"
- "You found its weakness! The flag is yours!"

## Puzzle Solutions (For Administrators)

### Challenge 1: Solution Path

1. Connect wallet to Sepolia network
2. Call `getElevensMessage(0)` to retrieve first encoded message
3. Decode from hex → base64 → reveals "LOOK AT THE LIGHTS"
4. Call `getChristmasLights()` to get array of 0s and 1s
5. Convert binary pattern to Morse code (0=dot, 1=dash)
6. Morse code translates to "ALPHABET WALL"
7. Call `getAlphabetWall()` to get cipher hint
8. Read past transactions to find more encoded messages
9. Decode using alphabet wall cipher (A=1, B=2, but reversed for Upside Down)
10. Apply Caesar cipher shift of 11 (Eleven's number)
11. Reveals private key components
12. Call `unlockGate()` with each decoded solution to progress
13. Final gate reveals target wallet address
14. Import wallet into MetaMask using reconstructed key
15. Check transaction input data for flag
16. Submit flag on website

**Example Clues:**
- Message 0: "4c4f4f4b20415420544845204c4947485453" (hex) → "LOOK AT THE LIGHTS" (ASCII)
- Christmas Lights: [0,1,1,1,0,0,0,1,1,1,0,0,0,1,1,1] → "--- --- ---" → "OOO"
- Alphabet Wall: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" but reversed
- Episode timestamp in event: 2556 seconds → Episode 2, Season 5, 56 minutes → hint
- Private key part encoded with Caesar shift 11

### Challenge 2: Solution Path

1. Connect wallet to Sepolia network
2. Read MindFlayerContract source code
3. Identify reentrancy vulnerability in `enterUpsideDown()` function
4. Notice it calls external contract before updating state
5. Write attack contract with fallback function
6. First exploit: Call `enterUpsideDown()` → triggers reentrancy → closes Gate 1
7. Event emitted with hex fragment: "0x303130383033" → decodes to "010803" → Episode 1, Season 8, 03 minutes
8. Episode hint leads to character "Eleven" → hash it for password
9. Call `closeGate(1, keccak256("Eleven"))` → unlocks fragment 1
10. Repeat exploit for Gates 2 and 3 with different character passwords
11. Fragment 2 hint: Episode 020504 → "Dustin"
12. Fragment 3 hint: Episode 030207 → "Hopper"
13. Collect all three fragments from `getMindFlayerFragment()`
14. Combine fragments in correct order (chronological by episode)
15. Call `defeatMindFlayer([fragment1, fragment2, fragment3])`
16. Receive complete flag
17. Submit flag on website

**Vulnerability Details:**
```solidity
// Reentrancy vulnerability
function enterUpsideDown() public payable {
    require(msg.value >= 0.01 ether, "Need energy to enter");
    
    // External call before state update (VULNERABLE!)
    (bool success, ) = msg.sender.call{value: msg.value}("");
    require(success, "Portal unstable");
    
    // State update happens after external call
    gatesClosed[msg.sender]++;
    inUpsideDown[msg.sender] = true;
    
    emit PortalEntered(msg.sender, gatesClosed[msg.sender]);
}

// Attack contract example
contract MindFlayerAttack {
    MindFlayerContract target;
    uint256 public attackCount;
    
    fallback() external payable {
        if (attackCount < 3) {
            attackCount++;
            target.enterUpsideDown{value: 0.01 ether}();
        }
    }
    
    function attack() external payable {
        target.enterUpsideDown{value: 0.01 ether}();
    }
}
```

## Performance Considerations

### Frontend Optimization
- Minimize bundle size (target < 500KB)
- Lazy load Web3 libraries
- Cache contract ABI locally
- Optimize images and assets
- Use CDN for static assets

### Blockchain Interaction
- Batch read calls when possible
- Use view functions to avoid gas costs
- Implement loading states for transactions
- Cache blockchain data when appropriate
- Provide gas estimation before transactions

## Maintenance and Updates

### Contract Updates
- Contracts are immutable once deployed
- For updates, deploy new contract and update frontend config
- Keep old contract addresses documented

### Frontend Updates
- Use Netlify's continuous deployment
- Test changes on preview deployments
- Maintain backward compatibility with contracts

### Monitoring
- Track website analytics
- Monitor contract interactions on Etherscan
- Collect user feedback
- Track completion rates

## Documentation Requirements

### User Documentation
- Challenge instructions and rules
- Wallet setup guide (MetaMask installation)
- Testnet ETH faucet links
- Hints and tips section
- FAQ for common issues

### Administrator Documentation
- Deployment guide
- Contract deployment scripts
- Frontend configuration guide
- Troubleshooting guide
- Solution walkthrough

## Future Enhancements (Out of Scope)

- Leaderboard system
- Multiple difficulty levels
- Additional challenges
- Team-based solving
- Automated hint system based on time spent
- Integration with club's main website
