// Configuration for Challenge 2: The Mind Flayer
const CONFIG = {
    // Network Configuration
    NETWORK_ID: 11155111, // Sepolia testnet
    NETWORK_NAME: "Sepolia",
    RPC_URL: "https://sepolia.infura.io/v3/YOUR_INFURA_KEY",
    
    // Contract Configuration (Update after deployment)
    CONTRACT_ADDRESS: "0x0000000000000000000000000000000000000000", // Update with deployed address
    
    // Contract ABIs
    MINDFLAYER_ABI: [
        "function enterUpsideDown() payable",
        "function closeGate(uint256 gateNumber, bytes32 password)",
        "function getMindFlayerFragment(uint256 fragmentId) view returns (bytes32)",
        "function defeatMindFlayer(bytes32[] memory fragmentArray) returns (string)",
        "function gatesClosed(address) view returns (uint256)",
        "function hasFragment(address, uint256) view returns (bool)",
        "function getFragmentsCollected(address collector) view returns (uint256)",
        "function demogorgon() view returns (uint256 strength, bool isDefeated, address defeatedBy)",
        "function getBalance() view returns (uint256)",
        "event PortalEntered(address indexed explorer, uint256 depth)",
        "event GateClosed(address indexed closer, uint256 gateNumber, bytes32 hint)",
        "event MindFlayerDefeated(address indexed defeater, string flag)"
    ],
    
    ATTACK_ABI: [
        "function attack() payable",
        "function withdraw()",
        "function getBalance() view returns (uint256)",
        "function getGatesClosed() view returns (uint256)"
    ],
    
    // Attack Contract Bytecode (MindFlayerAttack)
    ATTACK_BYTECODE: "0x", // Will be populated after compilation
    
    // Flag Configuration (hashed for validation)
    FLAG_HASH: "0x" + ethers.utils.keccak256(
        ethers.utils.toUtf8Bytes("FLAG{THE_MIND_FLAYER_HAS_BEEN_DEFEATED_HAWKINS_IS_SAFE}")
    ).slice(2),
    
    // Entry fee for exploit
    ENTRY_FEE: "0.01",
    
    // Theme Configuration
    THEME: {
        primaryColor: "#8B0000",
        secondaryColor: "#000000",
        accentColor: "#39ff14",
        shadowColor: "#4a0e4e"
    },
    
    // Etherscan Configuration
    ETHERSCAN_URL: "https://sepolia.etherscan.io"
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
