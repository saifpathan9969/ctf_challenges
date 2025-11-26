// Configuration for Challenge 1: The Upside Down Wallet
const CONFIG = {
    // Network Configuration
    NETWORK_ID: 11155111, // Sepolia testnet
    NETWORK_NAME: "Sepolia",
    RPC_URL: "https://sepolia.infura.io/v3/YOUR_INFURA_KEY",
    
    // Contract Configuration (Update after deployment)
    CONTRACT_ADDRESS: "0x0000000000000000000000000000000000000000", // Update with deployed address
    
    // Contract ABI (Update after compilation)
    CONTRACT_ABI: [
        "function getElevensMessage(uint256 messageId) view returns (bytes32)",
        "function getChristmasLights() view returns (uint256[])",
        "function getAlphabetWall() pure returns (string)",
        "function unlockGate(uint256 gateNumber, bytes32 solution) returns (bool)",
        "function getClueHint(uint256 clueId) view returns (string)",
        "function hasCompletedChallenge(address solver) view returns (bool)",
        "function getTargetWallet() view returns (address)",
        "function gatesUnlocked(address) view returns (uint256)",
        "function hasUnlockedGate(address, uint256) view returns (bool)",
        "event GateUnlocked(address indexed solver, uint256 gateNumber)",
        "event ElevensMessage(uint256 indexed messageId, string hint)"
    ],
    
    // Flag Configuration (hashed for validation)
    FLAG_HASH: "0x" + ethers.utils.keccak256(
        ethers.utils.toUtf8Bytes("FLAG{WILL_BYERS_IS_IN_THE_UPSIDE_DOWN_1983}")
    ).slice(2),
    
    // Theme Configuration
    THEME: {
        primaryColor: "#8B0000",
        secondaryColor: "#000000",
        accentColor: "#FF0000",
        glowColor: "#00ff00"
    },
    
    // Etherscan Configuration
    ETHERSCAN_URL: "https://sepolia.etherscan.io"
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
