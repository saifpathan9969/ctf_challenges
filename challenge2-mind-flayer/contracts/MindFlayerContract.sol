// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title MindFlayerContract
 * @dev Challenge 2: Breaking the Demogorgon Contract - The Mind Flayer's Weakness
 * 
 * The Mind Flayer has infected Hawkins through a vulnerable smart contract.
 * There are multiple gates that must be closed in sequence to weaken it.
 * The contract has a reentrancy vulnerability that can be exploited.
 * 
 * WARNING: This contract contains intentional vulnerabilities for educational purposes.
 * DO NOT use this pattern in production code!
 */
contract MindFlayerContract {
    
    struct DemogorgonState {
        uint256 strength;
        bool isDefeated;
        address defeatedBy;
    }
    
    // State variables
    DemogorgonState public demogorgon;
    mapping(address => uint256) public gatesClosed;
    mapping(address => bool) public inUpsideDown;
    mapping(uint256 => bytes32) private fragments;
    mapping(address => mapping(uint256 => bool)) public hasFragment;
    
    address public owner;
    string private flag;
    uint256 public constant REQUIRED_GATES = 3;
    uint256 public constant ENTRY_FEE = 0.01 ether;
    
    // Character password hashes
    bytes32 private constant ELEVEN_HASH = keccak256(abi.encodePacked("Eleven"));
    bytes32 private constant DUSTIN_HASH = keccak256(abi.encodePacked("Dustin"));
    bytes32 private constant HOPPER_HASH = keccak256(abi.encodePacked("Hopper"));
    
    // Events
    event PortalEntered(address indexed explorer, uint256 depth);
    event GateClosed(address indexed closer, uint256 gateNumber, bytes32 hint);
    event MindFlayerWeakened(uint256 fragmentsCollected);
    event MindFlayerDefeated(address indexed defeater, string flag);
    
    constructor(string memory _flag) payable {
        owner = msg.sender;
        flag = _flag;
        
        demogorgon = DemogorgonState({
            strength: 1000,
            isDefeated: false,
            defeatedBy: address(0)
        });
        
        // Initialize fragments with episode hints (hex encoded)
        // Fragment 0: "010803" -> Episode 1, Season 8, 03 minutes -> "Eleven"
        fragments[0] = bytes32(0x3031303830330000000000000000000000000000000000000000000000000000);
        
        // Fragment 1: "020504" -> Episode 2, Season 5, 04 minutes -> "Dustin"
        fragments[1] = bytes32(0x3032303530340000000000000000000000000000000000000000000000000000);
        
        // Fragment 2: "030207" -> Episode 3, Season 2, 07 minutes -> "Hopper"
        fragments[2] = bytes32(0x3033303230370000000000000000000000000000000000000000000000000000);
    }
    
    /**
     * @dev Enter the Upside Down (VULNERABLE TO REENTRANCY!)
     * This function has an intentional reentrancy vulnerability.
     * It makes an external call before updating state.
     */
    function enterUpsideDown() public payable {
        require(msg.value >= ENTRY_FEE, "Need energy to enter the Upside Down");
        require(gatesClosed[msg.sender] < REQUIRED_GATES, "All gates already closed");
        
        // VULNERABILITY: External call before state update!
        // This allows reentrancy attacks
        (bool success, ) = msg.sender.call{value: msg.value}("");
        require(success, "Portal unstable");
        
        // State update happens AFTER external call (VULNERABLE!)
        gatesClosed[msg.sender]++;
        inUpsideDown[msg.sender] = true;
        
        emit PortalEntered(msg.sender, gatesClosed[msg.sender]);
        
        // Weaken Mind Flayer with each gate closed
        if (demogorgon.strength > 0) {
            demogorgon.strength -= 333;
        }
    }
    
    /**
     * @dev Close a gate with the correct password
     * @param gateNumber The gate number to close (0-2)
     * @param password The password hash for this gate
     */
    function closeGate(uint256 gateNumber, bytes32 password) public {
        require(gateNumber < REQUIRED_GATES, "Invalid gate number");
        require(gatesClosed[msg.sender] > gateNumber, "Must exploit reentrancy first");
        require(!hasFragment[msg.sender][gateNumber], "Fragment already collected");
        
        // Validate password for each gate
        bytes32 expectedPassword;
        
        if (gateNumber == 0) {
            expectedPassword = ELEVEN_HASH;
        } else if (gateNumber == 1) {
            expectedPassword = DUSTIN_HASH;
        } else if (gateNumber == 2) {
            expectedPassword = HOPPER_HASH;
        }
        
        require(password == expectedPassword, "Incorrect password");
        
        // Mark fragment as collected
        hasFragment[msg.sender][gateNumber] = true;
        
        emit GateClosed(msg.sender, gateNumber, fragments[gateNumber]);
        emit MindFlayerWeakened(getFragmentsCollected(msg.sender));
    }
    
    /**
     * @dev Get a Mind Flayer fragment (episode hint)
     * @param fragmentId The fragment ID (0-2)
     * @return The fragment data (hex encoded episode number)
     */
    function getMindFlayerFragment(uint256 fragmentId) public view returns (bytes32) {
        require(fragmentId < REQUIRED_GATES, "Invalid fragment ID");
        require(hasFragment[msg.sender][fragmentId], "Fragment not yet collected");
        return fragments[fragmentId];
    }
    
    /**
     * @dev Defeat the Mind Flayer by providing all fragments in correct order
     * @param fragmentArray Array of fragments in chronological order
     * @return The flag
     */
    function defeatMindFlayer(bytes32[] memory fragmentArray) public returns (string memory) {
        require(fragmentArray.length == REQUIRED_GATES, "Must provide all fragments");
        require(getFragmentsCollected(msg.sender) == REQUIRED_GATES, "Collect all fragments first");
        require(!demogorgon.isDefeated, "Mind Flayer already defeated");
        
        // Verify fragments are in correct chronological order
        require(fragmentArray[0] == fragments[0], "Fragment 0 incorrect");
        require(fragmentArray[1] == fragments[1], "Fragment 1 incorrect");
        require(fragmentArray[2] == fragments[2], "Fragment 2 incorrect");
        
        // Defeat the Mind Flayer
        demogorgon.isDefeated = true;
        demogorgon.defeatedBy = msg.sender;
        
        emit MindFlayerDefeated(msg.sender, flag);
        
        return flag;
    }
    
    /**
     * @dev Get the number of fragments collected by an address
     * @param collector The address to check
     * @return The number of fragments collected
     */
    function getFragmentsCollected(address collector) public view returns (uint256) {
        uint256 count = 0;
        for (uint256 i = 0; i < REQUIRED_GATES; i++) {
            if (hasFragment[collector][i]) {
                count++;
            }
        }
        return count;
    }
    
    /**
     * @dev Check if an address has defeated the Mind Flayer
     * @param defeater The address to check
     * @return Whether the address has defeated the Mind Flayer
     */
    function hasDefeatedMindFlayer(address defeater) public view returns (bool) {
        return demogorgon.isDefeated && demogorgon.defeatedBy == defeater;
    }
    
    /**
     * @dev Get contract balance
     */
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
    
    /**
     * @dev Owner can withdraw funds
     */
    function withdraw() public {
        require(msg.sender == owner, "Only owner can withdraw");
        payable(owner).transfer(address(this).balance);
    }
    
    /**
     * @dev Receive function to accept ETH
     */
    receive() external payable {}
}
