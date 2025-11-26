# Implementation Plan

## Challenge 1: The Upside Down Wallet - Eleven's Cipher

- [x] 1. Set up Challenge 1 project structure



  - Create directory structure: `/challenge1-upside-down-wallet`
  - Initialize npm project with Hardhat for smart contract development
  - Set up frontend structure: `/public`, `/src`, `/src/components`, `/src/utils`
  - Configure Hardhat for Sepolia testnet deployment
  - Install dependencies: ethers.js, hardhat, dotenv
  - Create `.env.example` file with required environment variables




  - _Requirements: 4.1, 4.5_

- [x] 2. Implement UpsideDownWallet smart contract


  - [x] 2.1 Create contract with state variables and data structures


    - Define `Clue` struct with encodedData, hint, and isRevealed fields
    - Create mapping for clues storage
    - Define state variables: totalClues, targetWallet, gateUnlockStatus
    - Add owner and access control variables
    - _Requirements: 1.1, 1.2_
  


  - [ ] 2.2 Implement clue encoding and storage functions
    - Write `getElevensMessage()` function to return encoded clues
    - Implement `getChristmasLights()` to return Morse code pattern array
    - Create `getAlphabetWall()` function returning cipher hint
    - Add internal function to encode clues during deployment
    - _Requirements: 1.2, 5.4_


  
  - [ ] 2.3 Implement progressive gate unlocking mechanism
    - Write `unlockGate()` function with solution validation
    - Add logic to check if previous gates are unlocked
    - Emit `GateUnlocked` event with gate number
    - Store unlock status per address

    - _Requirements: 1.4, 5.2_
  
  - [ ] 2.4 Add event emissions with episode-based timestamps
    - Define `PortalOpened` event with episode and timestamp parameters
    - Emit events during contract initialization with encoded hints

    - Add `GateUnlocked` event emissions
    - _Requirements: 1.2, 5.3_
  
  - [x] 2.5 Create constructor with encoded clues initialization





    - Accept target wallet address as parameter
    - Initialize all clue fragments with multi-layer encoding
    - Set up Morse code pattern for Christmas lights
    - Deploy with pre-encoded private key fragments
    - _Requirements: 1.1, 1.3_



- [ ] 3. Create deployment scripts for Challenge 1
  - [ ] 3.1 Write Hardhat deployment script
    - Create `deploy-challenge1.js` with deployment logic
    - Encode clues using hex, base64, Morse code, and Caesar cipher


    - Generate target wallet and store private key securely
    - Deploy contract with encoded clues
    - Log contract address and target wallet address





    - _Requirements: 4.2, 4.3, 4.4_
  
  - [ ] 3.2 Add contract verification script
    - Configure Hardhat for Etherscan verification
    - Create verification task
    - Test verification on Sepolia



    - _Requirements: 4.4_
  
  - [ ] 3.3 Create helper scripts for clue generation
    - Write utility to encode messages in multiple layers
    - Create Morse code generator for Christmas lights pattern
    - Implement alphabet wall cipher encoder


    - Add Caesar cipher with shift 11
    - _Requirements: 1.3, 5.4_

- [ ] 4. Build Challenge 1 frontend
  - [ ] 4.1 Create HTML structure with Stranger Things theme
    - Design landing page with Upside Down aesthetics

    - Add challenge narrative and instructions section
    - Create sections for clues, hints, and progress tracking
    - Add wallet connection button area
    - Include flag submission form
    - _Requirements: 3.1, 3.2, 6.2_
  
  - [ ] 4.2 Implement CSS styling with 1980s theme
    - Create dark red, black, and gray color scheme

    - Add 1980s style fonts and typography
    - Implement Upside Down particle effects background
    - Add flickering light animations
    - Style buttons and forms with retro aesthetic
    - Make responsive for mobile and desktop
    - _Requirements: 6.2_
  

  - [ ] 4.3 Implement wallet connection functionality
    - Create `walletConnect.js` utility
    - Add MetaMask detection and connection
    - Implement network validation (Sepolia)
    - Add wallet address display
    - Handle connection errors and user rejection
    - _Requirements: 3.1_

  
  - [ ] 4.4 Build contract interaction module
    - Create `contractInteraction.js` with ethers.js setup
    - Implement functions to call `getElevensMessage()`
    - Add function to retrieve Christmas lights pattern
    - Create function to call `getAlphabetWall()`
    - Implement `unlockGate()` transaction function

    - Add event listener for contract events
    - _Requirements: 3.3, 5.2_
  
  - [ ] 4.5 Create clue decoding utilities
    - Write hex to ASCII decoder
    - Implement base64 decoder
    - Create Morse code translator (binary to text)
    - Add alphabet wall cipher decoder with reverse logic
    - Implement Caesar cipher decoder with shift 11
    - _Requirements: 1.2, 5.4_
  
  - [ ] 4.6 Build interactive clue display components
    - Create component to display encoded messages
    - Add interactive decoder tools for each encoding layer
    - Implement progress tracker showing unlocked gates
    - Add hint system that reveals after time or attempts
    - Display past transaction data viewer
    - _Requirements: 3.2, 5.3_
  
  - [ ] 4.7 Implement flag submission and validation
    - Create flag input form
    - Add client-side flag validation (hash comparison)
    - Implement success animation with Stranger Things quotes
    - Add confetti or special effects on success
    - Display error messages for incorrect flags
    - _Requirements: 3.4, 3.5, 6.5_
  
  - [ ] 4.8 Add configuration and environment setup
    - Create `config.js` with contract address and ABI


    - Set up environment variables for Sepolia RPC
    - Add flag hash for validation
    - Configure network parameters
    - _Requirements: 4.5_

- [ ] 5. Deploy and test Challenge 1
  - [x] 5.1 Deploy smart contract to Sepolia



    - Fund deployer wallet with Sepolia ETH
    - Run deployment script
    - Verify contract on Etherscan
    - Test all contract functions manually
    - _Requirements: 4.1, 4.2_
  

  - [ ] 5.2 Configure frontend with deployed contract
    - Update config.js with contract address
    - Add contract ABI to frontend
    - Test wallet connection
    - Verify all contract interactions work
    - _Requirements: 4.5_

  
  - [ ] 5.3 Build and deploy to Netlify
    - Create build script for static site
    - Test build locally
    - Create Netlify configuration file
    - Deploy to Netlify

    - Test live site with MetaMask
    - _Requirements: 4.1_

## Challenge 2: Breaking the Demogorgon Contract - The Mind Flayer's Weakness

- [x] 6. Set up Challenge 2 project structure

  - Create directory structure: `/challenge2-mind-flayer`
  - Initialize npm project with Hardhat
  - Set up frontend structure similar to Challenge 1
  - Configure Hardhat for Sepolia testnet
  - Install dependencies: ethers.js, hardhat, dotenv
  - Create `.env.example` file
  - _Requirements: 4.1, 4.5_


- [ ] 7. Implement MindFlayerContract with reentrancy vulnerability
  - [ ] 7.1 Create contract with vulnerable state management
    - Define state variables: gatesClosed mapping, inUpsideDown mapping
    - Create fragments storage for flag pieces




    - Add owner and configuration variables
    - Set up payable functions for reentrancy
    - _Requirements: 2.1, 2.2_
  
  - [ ] 7.2 Implement vulnerable enterUpsideDown function
    - Write payable function requiring 0.01 ETH

    - Add external call BEFORE state update (vulnerability)
    - Implement state update after external call
    - Emit PortalEntered event with depth tracking
    - _Requirements: 2.2, 5.2_





  
  - [ ] 7.3 Create gate closing mechanism
    - Implement `closeGate()` function with password validation
    - Validate passwords using keccak256 hash of character names
    - Check that corresponding gate was exploited
    - Emit GateClosed event with encoded hints
    - _Requirements: 2.4, 5.2_


  
  - [ ] 7.4 Implement fragment revelation system
    - Create `getMindFlayerFragment()` function
    - Return hex-encoded episode numbers as fragments


    - Require gate to be closed before revealing fragment
    - Store fragments with episode hints (010803, 020504, 030207)






    - _Requirements: 2.4, 5.4_
  
  - [ ] 7.5 Add final flag assembly function
    - Write `defeatMindFlayer()` accepting array of fragments
    - Validate all three gates are closed


    - Check fragments are in correct chronological order
    - Combine fragments to reveal complete flag
    - Emit MindFlayerDefeated event
    - _Requirements: 2.4_
  
  - [ ] 7.6 Create constructor with flag initialization
    - Accept flag string as parameter

    - Split flag into three fragments
    - Encode fragments with episode number hints
    - Initialize character name password hashes
    - _Requirements: 2.1, 2.2_

- [x] 8. Create example attack contract

  - [ ] 8.1 Write AttackContract for reentrancy exploit
    - Create contract with fallback/receive function
    - Implement attack counter to limit reentrancy depth
    - Add logic to call enterUpsideDown recursively
    - Include withdraw function for recovered ETH
    - _Requirements: 2.2, 5.2_
  
  - [x] 8.2 Add attack execution function

    - Write public attack() function to initiate exploit
    - Send initial 0.01 ETH to trigger vulnerability
    - Handle reentrancy loop for 3 iterations
    - Emit events for debugging
    - _Requirements: 2.2_


- [ ] 9. Create deployment scripts for Challenge 2
  - [ ] 9.1 Write Hardhat deployment script
    - Create `deploy-challenge2.js`
    - Generate flag and split into fragments
    - Encode fragments with episode hints
    - Deploy MindFlayerContract with flag
    - Fund contract with ETH for reentrancy
    - Log contract address

    - _Requirements: 4.2, 4.3, 4.4_
  
  - [ ] 9.2 Add contract verification script
    - Configure Etherscan verification
    - Verify MindFlayerContract
    - Test verification

    - _Requirements: 4.4_
  
  - [ ] 9.3 Create helper scripts for fragment encoding
    - Write utility to encode episode numbers
    - Create character name hash generator
    - Add fragment splitting logic
    - _Requirements: 2.2, 5.4_


- [ ] 10. Build Challenge 2 frontend
  - [ ] 10.1 Create HTML structure with Mind Flayer theme
    - Design landing page with dark, ominous aesthetics
    - Add challenge narrative about Mind Flayer and gates
    - Create section for contract source code display
    - Add exploit interface area

    - Include flag submission form
    - _Requirements: 3.1, 3.2, 6.1_
  
  - [ ] 10.2 Implement CSS styling with dark theme
    - Create dark green, black, and blood red color scheme
    - Add ominous, bold typography
    - Implement dark forest or lab background
    - Add pulsing shadow animations
    - Style code display with syntax highlighting
    - Make responsive design
    - _Requirements: 6.2_
  
  - [ ] 10.3 Implement wallet connection functionality
    - Reuse wallet connection utility from Challenge 1
    - Add MetaMask connection
    - Validate Sepolia network
    - Display wallet address and balance
    - _Requirements: 3.1_
  
  - [ ] 10.4 Build contract interaction module
    - Create `contractInteraction.js` for MindFlayer contract
    - Implement function to call `enterUpsideDown()`
    - Add function to call `closeGate()` with password
    - Create function to retrieve fragments
    - Implement `defeatMindFlayer()` transaction
    - Add event listeners for all contract events
    - _Requirements: 3.3, 5.2_
  
  - [ ] 10.5 Create contract source code display
    - Add syntax-highlighted code viewer
    - Display MindFlayerContract source code
    - Highlight vulnerable sections
    - Add annotations explaining reentrancy
    - _Requirements: 2.3_
  
  - [ ] 10.6 Build exploit interface components
    - Create custom transaction builder UI
    - Add parameter input fields for functions
    - Implement gas estimation display
    - Create transaction status tracker
    - Add event log viewer showing PortalEntered events
    - Display gates closed progress (0/3, 1/3, 2/3, 3/3)
    - _Requirements: 3.2, 5.3_
  
  - [ ] 10.7 Create fragment decoding utilities
    - Write hex to episode number decoder
    - Add episode number to character name hint system
    - Implement fragment ordering validator
    - Create visual fragment collector display
    - _Requirements: 2.4, 5.4_
  
  - [ ] 10.8 Implement attack contract deployment helper
    - Create UI to deploy AttackContract from browser
    - Add form to input MindFlayer contract address
    - Implement deployment transaction
    - Display deployed attack contract address
    - Add button to execute attack
    - _Requirements: 2.2, 5.2_
  
  - [ ] 10.9 Implement flag submission and validation
    - Create flag input form
    - Add client-side validation
    - Implement success animation with Stranger Things quotes
    - Add victory effects
    - Display error messages
    - _Requirements: 3.4, 3.5, 6.5_
  
  - [ ] 10.10 Add configuration and environment setup
    - Create `config.js` with contract addresses and ABIs
    - Set up environment variables
    - Add flag hash for validation
    - Configure network parameters
    - _Requirements: 4.5_

- [ ] 11. Deploy and test Challenge 2
  - [ ] 11.1 Deploy smart contract to Sepolia
    - Fund deployer wallet with Sepolia ETH
    - Run deployment script
    - Fund MindFlayer contract with ETH for reentrancy
    - Verify contract on Etherscan
    - Test vulnerability manually
    - _Requirements: 4.1, 4.2_
  
  - [ ] 11.2 Configure frontend with deployed contract
    - Update config.js with contract address
    - Add contract ABI
    - Test wallet connection
    - Verify contract interactions
    - Test attack contract deployment
    - _Requirements: 4.5_
  
  - [ ] 11.3 Build and deploy to Netlify
    - Create build script
    - Test build locally
    - Create Netlify configuration
    - Deploy to Netlify
    - Test live site end-to-end
    - _Requirements: 4.1_

## Documentation and Final Testing

- [ ] 12. Create user documentation
  - Write README for each challenge with instructions
  - Create MetaMask setup guide
  - Add Sepolia testnet configuration instructions
  - Include links to Sepolia ETH faucets
  - Write hints and tips section for each challenge
  - Create FAQ for common issues
  - _Requirements: 3.2_

- [ ] 13. Create administrator documentation
  - Write deployment guide for both challenges
  - Document contract deployment process
  - Create frontend configuration guide
  - Add troubleshooting section
  - Write complete solution walkthrough for admins
  - Document how to reset/redeploy challenges
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 14. Perform end-to-end testing
  - Test Challenge 1 complete solving flow
  - Test Challenge 2 complete exploit flow
  - Verify all Stranger Things references are accurate
  - Test on multiple browsers (Chrome, Firefox, Brave)
  - Test on mobile devices
  - Verify error handling for all edge cases
  - Test with fresh wallets (no prior knowledge)
  - Validate difficulty level is appropriate
  - _Requirements: 1.5, 2.5, 3.5, 6.3, 6.4, 6.5_
