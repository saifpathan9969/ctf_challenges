const hre = require("hardhat");
const { ethers } = require("hardhat");

async function main() {
  console.log("🌀 Opening portal to the Upside Down...\n");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH\n");

  // Generate target wallet (Will Byers' lost wallet)
  const targetWallet = ethers.Wallet.createRandom();
  console.log("🎯 Target Wallet (Will Byers' Wallet):");
  console.log("   Address:", targetWallet.address);
  console.log("   Private Key:", targetWallet.privateKey);
  console.log("   ⚠️  SAVE THIS PRIVATE KEY - It's needed for the solution!\n");

  // Deploy UpsideDownWallet contract
  console.log("📡 Deploying UpsideDownWallet contract...");
  const UpsideDownWallet = await ethers.getContractFactory("UpsideDownWallet");
  const contract = await UpsideDownWallet.deploy(targetWallet.address);
  
  await contract.waitForDeployment();
  const contractAddress = await contract.getAddress();
  
  console.log("✅ UpsideDownWallet deployed to:", contractAddress);
  console.log("   Target Wallet:", targetWallet.address);
  console.log("\n🔮 Portal opened! Contract is live on the blockchain.\n");

  // Send a transaction to the target wallet with the flag
  console.log("📨 Sending flag to target wallet...");
  const flag = "FLAG{WILL_BYERS_IS_IN_THE_UPSIDE_DOWN_1983}";
  
  // Send transaction with flag in input data
  const tx = await deployer.sendTransaction({
    to: targetWallet.address,
    value: ethers.parseEther("0.001"), // Small amount of ETH
    data: ethers.hexlify(ethers.toUtf8Bytes(flag))
  });
  
  await tx.wait();
  console.log("✅ Flag sent in transaction:", tx.hash);
  console.log("   Flag:", flag);
  console.log("\n🎯 Challenge Setup Complete!\n");

  // Display summary
  console.log("=" .repeat(60));
  console.log("DEPLOYMENT SUMMARY");
  console.log("=" .repeat(60));
  console.log("Contract Address:", contractAddress);
  console.log("Target Wallet:", targetWallet.address);
  console.log("Target Private Key:", targetWallet.privateKey);
  console.log("Flag Transaction:", tx.hash);
  console.log("Flag:", flag);
  console.log("=" .repeat(60));
  console.log("\n📝 Next Steps:");
  console.log("1. Update frontend config.js with contract address");
  console.log("2. Verify contract on Etherscan:");
  console.log(`   npx hardhat verify --network sepolia ${contractAddress} ${targetWallet.address}`);
  console.log("3. Test the contract functions");
  console.log("4. Deploy frontend to Netlify\n");

  // Save deployment info to file
  const fs = require('fs');
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: contractAddress,
    targetWallet: targetWallet.address,
    targetPrivateKey: targetWallet.privateKey,
    flagTransaction: tx.hash,
    flag: flag,
    deployedAt: new Date().toISOString()
  };
  
  fs.writeFileSync(
    'deployment-info.json',
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("💾 Deployment info saved to deployment-info.json\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
