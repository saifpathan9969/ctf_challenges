const hre = require("hardhat");
const fs = require('fs');

async function main() {
  console.log("🔍 Verifying contract on Etherscan...\n");

  // Read deployment info
  if (!fs.existsSync('deployment-info.json')) {
    console.error("❌ deployment-info.json not found!");
    console.log("Please deploy the contract first using: npm run deploy");
    process.exit(1);
  }

  const deploymentInfo = JSON.parse(fs.readFileSync('deployment-info.json', 'utf8'));
  
  console.log("Contract Address:", deploymentInfo.contractAddress);
  console.log("Target Wallet:", deploymentInfo.targetWallet);
  console.log("\nVerifying...\n");

  try {
    await hre.run("verify:verify", {
      address: deploymentInfo.contractAddress,
      constructorArguments: [deploymentInfo.targetWallet],
    });
    
    console.log("\n✅ Contract verified successfully!");
    console.log(`View on Etherscan: https://sepolia.etherscan.io/address/${deploymentInfo.contractAddress}`);
  } catch (error) {
    if (error.message.includes("Already Verified")) {
      console.log("\n✅ Contract is already verified!");
      console.log(`View on Etherscan: https://sepolia.etherscan.io/address/${deploymentInfo.contractAddress}`);
    } else {
      console.error("\n❌ Verification failed:", error.message);
      process.exit(1);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
