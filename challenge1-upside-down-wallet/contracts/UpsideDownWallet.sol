// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title UpsideDownWallet
 * @dev Challenge 1: The Upside Down Wallet - Eleven's Cipher
 * November 6, 1983. Eleven has opened a portal to the Upside Down.
 * Will Byers' secret wallet has been lost in the parallel dimension.
 * Decode Eleven's messages, translate the Christmas lights Morse code,
 * and use the alphabet wall cipher to reconstruct the private key.
 */
contract UpsideDownWallet {
    
    struct Clue {
        bytes32 encodedData;
        string hint;
        bool isRevealed;
    }
    
    // State variables
    mapping(uint256 => Clue) public clues;
    uint256 public totalClues;
    address public targetWallet;
    address public owner;
    
    // Gate unlocking progress per address
    mapping(address => uint256) public gatesUnlocked;
    mapping(address => mapping(uint256 => bool)) public hasUnlockedGate;
    
    // Christmas lights Morse code pattern
    uint256[] private christmasLights;
    
    // Events with episode-based timestamps
    event PortalOpened(uint256 indexed episode, uint256 timestamp, bytes32 clueHash);
    event GateUnlocked(address indexed solver, uint256 gateNumber);
    event ElevensMessage(uint256 indexed messageId, string hint);
    
    constructor(address _targetWallet) {
        owner = msg.sender;
        targetWallet = _targetWallet;
        
        // Initialize clues with multi-layer encoding
        _initializeClues();
        
        // Initialize Christmas lights Morse code pattern
        _initializeChristmasLights();
        
        // Emit portal opened events with episode hints
        emit PortalOpened(010803, block.timestamp, keccak256("LOOK AT THE LIGHTS"));
        emit PortalOpened(020504, block.timestamp + 100, keccak256("ALPHABET WALL"));
        emit PortalOpened(030207, block.timestamp + 200, keccak256("ELEVEN"));
    }
    
    /**
     * @dev Initialize encoded clues
     * Clues are encoded in multiple layers: hex -> base64 -> Morse -> alphabet wall -> Caesar
     */
    function _initializeClues() private {
        // Clue 0: "LOOK AT THE LIGHTS" (hex encoded)
        clues[0] = Clue({
            encodedData: bytes32(0x4c4f4f4b20415420544845204c4947485453000000000000000000000000),
            hint: "Eleven's first message from the Upside Down",
            isRevealed: true
        });
        
        // Clue 1: First part of private key hint (base64 encoded in hex)
        clues[1] = Clue({
            encodedData: bytes32(0x5447686c49484e6c593356795a5342705a434270637942305a5868300000),
            hint: "Joyce painted letters on the wall",
            isRevealed: false
        });
        
        // Clue 2: Second part with Caesar cipher hint
        clues[2] = Clue({
            encodedData: bytes32(0x456c6576656e277320626972746864617920697320746865206b6579000000),
            hint: "Remember Eleven's number",
            isRevealed: false
        });
        
        // Clue 3: Final assembly instruction
        clues[3] = Clue({
            encodedData: bytes32(0x436f6d62696e6520616c6c20706172747320776974682073686966742031),
            hint: "The Upside Down reverses everything",
            isRevealed: false
        });
        
        totalClues = 4;
    }
    
    /**
     * @dev Initialize Christmas lights Morse code pattern
     * Pattern represents Morse code: 0 = dot, 1 = dash
     * Translates to "ALPHABET WALL"
     */
    function _initializeChristmasLights() private {
        // A: .-  (01)
        christmasLights.push(0);
        christmasLights.push(1);
        // L: .-.. (0100)
        christmasLights.push(0);
        christmasLights.push(1);
        christmasLights.push(0);
        christmasLights.push(0);
        // P: .--. (0110)
        christmasLights.push(0);
        christmasLights.push(1);
        christmasLights.push(1);
        christmasLights.push(0);
        // H: .... (0000)
        christmasLights.push(0);
        christmasLights.push(0);
        christmasLights.push(0);
        christmasLights.push(0);
        // A: .-  (01)
        christmasLights.push(0);
        christmasLights.push(1);
    }
    
    /**
     * @dev Get Eleven's encoded message
     * @param messageId The ID of the message to retrieve
     * @return The encoded message data
     */
    function getElevensMessage(uint256 messageId) public view returns (bytes32) {
        require(messageId < totalClues, "Invalid message ID");
        return clues[messageId].encodedData;
    }
    
    /**
     * @dev Get the Christmas lights Morse code pattern
     * @return Array of 0s and 1s representing dots and dashes
     */
    function getChristmasLights() public view returns (uint256[] memory) {
        return christmasLights;
    }
    
    /**
     * @dev Get the alphabet wall cipher hint
     * @return The alphabet string with Upside Down twist
     */
    function getAlphabetWall() public pure returns (string memory) {
        // Reversed alphabet for Upside Down effect
        return "ZYXWVUTSRQPONMLKJIHGFEDCBA";
    }
    
    /**
     * @dev Unlock a gate by providing the correct solution
     * @param gateNumber The gate number to unlock (0-3)
     * @param solution The solution hash for this gate
     * @return success Whether the gate was successfully unlocked
     */
    function unlockGate(uint256 gateNumber, bytes32 solution) public returns (bool) {
        require(gateNumber < totalClues, "Invalid gate number");
        require(!hasUnlockedGate[msg.sender][gateNumber], "Gate already unlocked");
        
        // Verify previous gates are unlocked (except for gate 0)
        if (gateNumber > 0) {
            require(hasUnlockedGate[msg.sender][gateNumber - 1], "Previous gate must be unlocked first");
        }
        
        // Validate solution for each gate
        bytes32 expectedSolution;
        
        if (gateNumber == 0) {
            // Gate 0: Must decode "LOOK AT THE LIGHTS"
            expectedSolution = keccak256(abi.encodePacked("LOOK AT THE LIGHTS"));
        } else if (gateNumber == 1) {
            // Gate 1: Must decode base64 message
            expectedSolution = keccak256(abi.encodePacked("ALPHABET"));
        } else if (gateNumber == 2) {
            // Gate 2: Must apply Caesar cipher with shift 11
            expectedSolution = keccak256(abi.encodePacked("ELEVEN"));
        } else if (gateNumber == 3) {
            // Gate 3: Must combine all parts correctly
            expectedSolution = keccak256(abi.encodePacked("WILL BYERS"));
        }
        
        require(solution == expectedSolution, "Incorrect solution");
        
        // Unlock the gate
        hasUnlockedGate[msg.sender][gateNumber] = true;
        gatesUnlocked[msg.sender]++;
        
        // Reveal next clue
        if (gateNumber + 1 < totalClues) {
            clues[gateNumber + 1].isRevealed = true;
        }
        
        emit GateUnlocked(msg.sender, gateNumber);
        emit ElevensMessage(gateNumber, clues[gateNumber].hint);
        
        return true;
    }
    
    /**
     * @dev Get clue hint if revealed
     * @param clueId The clue ID
     * @return The hint string
     */
    function getClueHint(uint256 clueId) public view returns (string memory) {
        require(clueId < totalClues, "Invalid clue ID");
        require(clues[clueId].isRevealed, "Clue not yet revealed");
        return clues[clueId].hint;
    }
    
    /**
     * @dev Check if all gates are unlocked for an address
     * @param solver The address to check
     * @return Whether all gates are unlocked
     */
    function hasCompletedChallenge(address solver) public view returns (bool) {
        return gatesUnlocked[solver] == totalClues;
    }
    
    /**
     * @dev Get the target wallet address (revealed after all gates unlocked)
     * @return The target wallet address
     */
    function getTargetWallet() public view returns (address) {
        require(hasCompletedChallenge(msg.sender), "Complete all gates first");
        return targetWallet;
    }
}
