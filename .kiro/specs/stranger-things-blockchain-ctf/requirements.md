# Requirements Document

## Introduction

This document specifies the requirements for two blockchain-based Capture The Flag (CTF) challenges themed around the Netflix series "Stranger Things". Each challenge will be a standalone website hosted on Netlify. The challenges will be of moderate difficulty, designed to test participants' knowledge of blockchain technology, smart contracts, cryptography, and problem-solving skills while incorporating elements from the Stranger Things universe. The challenges should be accessible to participants with intermediate blockchain knowledge.

## Glossary

- **Challenge Website**: A standalone web application for a single CTF challenge, hosted on Netlify
- **Participant**: A user attempting to solve the CTF challenges
- **Flag**: A secret string that participants must discover to complete a challenge
- **Smart Contract**: A self-executing program deployed on a blockchain network
- **Upside Down Wallet**: A blockchain wallet address used in Challenge 1 themed after the parallel dimension
- **Demogorgon Contract**: The smart contract used in Challenge 2 themed after the creature from Stranger Things
- **Web3 Interface**: The frontend component that allows participants to interact with blockchain networks
- **Netlify**: The hosting platform where both Challenge Websites will be deployed

## Requirements

### Requirement 1: Challenge 1 - The Upside Down Wallet

**User Story:** As a CTF participant, I want to solve a blockchain puzzle involving cryptographic keys and wallet recovery themed around the Upside Down dimension, so that I can demonstrate my understanding of blockchain fundamentals and cryptography.

#### Acceptance Criteria

1. THE Challenge Website SHALL provide a challenge description that incorporates Stranger Things lore about the Upside Down dimension and relates it to a lost wallet scenario
2. WHEN a Participant accesses the Challenge Website, THE Challenge Website SHALL display encrypted clues hidden within blockchain transaction data or smart contract storage
3. THE Challenge Website SHALL provide a deployed Smart Contract on a test network that contains encoded messages requiring decryption or pattern recognition to reveal wallet private key components
4. WHEN a Participant successfully reconstructs the Upside Down Wallet private key and accesses the wallet, THE Smart Contract SHALL reveal the Flag stored in the wallet's transaction history or contract interaction
5. WHEN a Participant submits the correct Flag, THE Challenge Website SHALL validate the submission and display a success message

### Requirement 2: Challenge 2 - Breaking the Demogorgon Contract

**User Story:** As a CTF participant, I want to exploit a vulnerable smart contract themed around the Demogorgon creature, so that I can demonstrate my knowledge of smart contract security and vulnerability exploitation.

#### Acceptance Criteria

1. THE Challenge Website SHALL provide a challenge description that frames the smart contract as a "Demogorgon" that must be defeated by finding its weakness
2. THE Challenge Website SHALL provide a deployed Demogorgon Contract on a test network with an intentional vulnerability such as reentrancy, integer overflow, access control flaw, or logic error
3. WHEN a Participant analyzes the Demogorgon Contract source code, THE Challenge Website SHALL provide the contract source code and sufficient information for the Participant to identify the vulnerability
4. WHEN a Participant successfully exploits the vulnerability in the Demogorgon Contract, THE Smart Contract SHALL emit an event or update state to reveal the Flag
5. WHEN a Participant submits the correct Flag, THE Challenge Website SHALL validate the submission and display a success message

### Requirement 3: Web Interface and User Experience

**User Story:** As a CTF participant, I want an intuitive web interface to access challenge descriptions, interact with smart contracts, and submit flags, so that I can focus on solving the puzzles rather than struggling with the platform.

#### Acceptance Criteria

1. EACH Challenge Website SHALL provide a Web3 Interface that allows Participants to connect their blockchain wallets using standard wallet connection protocols
2. WHEN a Participant visits a Challenge Website, THE Challenge Website SHALL display the challenge title, description, difficulty level, point value, and any provided clues or resources
3. THE Challenge Website SHALL display the contract address and provide the ABI to enable blockchain interaction
4. THE Challenge Website SHALL provide a flag submission form that accepts text input
5. WHEN a Participant submits a Flag, THE Challenge Website SHALL validate the submission within 5 seconds and display success or failure feedback with Stranger Things themed messages

### Requirement 4: Challenge Deployment and Hosting

**User Story:** As a club administrator, I want to deploy the CTF challenges as separate websites on Netlify and deploy smart contracts on a test blockchain network, so that participants can solve challenges without incurring real cryptocurrency costs.

#### Acceptance Criteria

1. EACH Challenge Website SHALL be deployable to Netlify as a static site or serverless application
2. THE Challenge Website SHALL support deployment of Smart Contracts to Ethereum test networks such as Sepolia or Goerli
3. THE Challenge Website SHALL provide deployment scripts that initialize the Smart Contract with the flag and configuration
4. WHEN an administrator deploys a Smart Contract, THE deployment script SHALL verify successful deployment and output the contract address
5. EACH Challenge Website SHALL include a configuration file where the administrator can set the deployed contract address and network details

### Requirement 5: Web3 Puzzle Mechanics

**User Story:** As a CTF participant, I want to solve interactive Web3 puzzles that require blockchain interaction and problem-solving, so that I can demonstrate my practical Web3 skills beyond just reading smart contracts.

#### Acceptance Criteria

1. EACH Challenge Website SHALL include interactive Web3 puzzle elements that require Participants to perform blockchain transactions or queries
2. THE Challenge Website SHALL require Participants to call specific smart contract functions with correct parameters to progress through the challenge
3. WHEN a Participant interacts with the Smart Contract, THE Challenge Website SHALL provide feedback on their actions through transaction receipts or contract events
4. THE Challenge Website SHALL incorporate puzzle elements such as decoding blockchain data, analyzing transaction patterns, or manipulating contract state
5. THE Smart Contract SHALL use cryptographic techniques such as hashing, encoding, or signature verification as part of the puzzle mechanics

### Requirement 6: Theming and Narrative Integration

**User Story:** As a CTF participant, I want the challenges to incorporate authentic Stranger Things references and atmosphere, so that the experience is immersive and engaging beyond just technical problem-solving.

#### Acceptance Criteria

1. EACH Challenge Website SHALL incorporate Stranger Things character names, locations, or plot elements into challenge descriptions and variable names
2. EACH Challenge Website SHALL use visual theming elements such as 1980s aesthetics, Upside Down imagery, or Stranger Things color schemes in the user interface
3. WHEN a Participant reads challenge descriptions, THE Challenge Website SHALL present narrative text that connects the technical puzzle to Stranger Things lore
4. THE Smart Contract SHALL use thematic naming conventions for functions and variables that reference the show
5. WHEN a Participant solves a challenge, THE Challenge Website SHALL display success messages that incorporate Stranger Things quotes or references
