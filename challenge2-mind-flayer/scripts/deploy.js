const hre = require("hardhat");
const { ethers } = require("hardhat");

async function main() {
  console.log("🧠 Summoning the Mind Flayer...\n");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH\n");

  // Generate flag
  const flag = "FLAG{THE_MIND_FLAYER_HAS_BEEN_DEFEATED_HAWKINS_IS_SAFE}";
  console.log("🏁 Flag:", flag);
  console.log("   ⚠️  SAVE THIS FLAG - It's needed for validation!\n");

  // Deploy MindFlayerContract with flag
  console.log("📡 Deploying MindFlayerContract...");
  const MindFlayerContract = await ethers.getContractFactory("MindFlayerContract");
  
  // Deploy with 0.1 ETH to fund the contract for reentrancy
  const contract = await MindFlayerContract.deploy(flag, {
    value: ethers.parseEther("0.1")
  });
  
  await contract.waitForDeployment();
  const contractAddress = await contract.getAddress();
  
  console.log("✅ MindFlayerContract deployed to:", contractAddress);
  console.log("   Contract balance:", ethers.formatEther(await ethers.provider.getBalance(contractAddress)), "ETH");
  console.log("\n🧠 Mind Flayer is active and vulnerable!\n");

  // Display fragment hints
  console.log("🔮 Fragment Hints (Episode Numbers):");
  console.log("   Fragment 0: 010803 -> Episode 1, Season 8, 03 min -> Password: Eleven");
  console.log("   Fragment 1: 020504 -> Episode 2, Season 5, 04 min -> Password: Dustin");
  console.log("   Fragment 2: 030207 -> Episode 3, Season 2, 07 min -> Password: Hopper");
  console.log();

  // Display password hashes for verification
  console.log("🔐 Password Hashes:");
  console.log("   Eleven:", ethers.keccak256(ethers.toUtf8Bytes("Eleven")));
  console.log("   Dustin:", ethers.keccak256(ethers.toUtf8Bytes("Dustin")));
  console.log("   Hopper:", ethers.keccak256(ethers.toUtf8Bytes("Hopper")));
  console.log();

  // Display summary
  console.log("=" .repeat(60));
  console.log("DEPLOYMENT SUMMARY");
  console.log("=" .repeat(60));
  console.log("Contract Address:", contractAddress);
  console.log("Flag:", flag);
  console.log("Contract Balance:", ethers.formatEther(await ethers.provider.getBalance(contractAddress)), "ETH");
  console.log("=" .repeat(60));
  console.log("\n📝 Next Steps:");
  console.log("1. Update frontend config.js with contract address");
  console.log("2. Verify contract on Etherscan:");
  console.log(`   npx hardhat verify --network sepolia ${contractAddress} "${flag}"`);
  console.log("3. Test the reentrancy vulnerability");
  console.log("4. Deploy frontend to Netlify\n");

  console.log("🎯 Challenge Solution Path:");
  console.log("1. Deploy attack contract targeting MindFlayerContract");
  console.log("2. Call attack() with 0.01 ETH to exploit reentrancy 3 times");
  console.log("3. Call closeGate(0, hash('Eleven')) to get fragment 0");
  console.log("4. Call closeGate(1, hash('Dustin')) to get fragment 1");
  console.log("5. Call closeGate(2, hash('Hopper')) to get fragment 2");
  console.log("6. Call defeatMindFlayer([fragment0, fragment1, fragment2])");
  console.log("7. Submit the flag on the website\n");

  // Save deployment info to file
  const fs = require('fs');
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: contractAddress,
    flag: flag,
    fragmentHints: {
      fragment0: "010803 -> Eleven",
      fragment1: "020504 -> Dustin",
      fragment2: "030207 -> Hopper"
    },
    passwordHashes: {
      Eleven: ethers.keccak256(ethers.toUtf8Bytes("Eleven")),
      Dustin: ethers.keccak256(ethers.toUtf8Bytes("Dustin")),
      Hopper: ethers.keccak256(ethers.toUtf8Bytes("Hopper"))
    },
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
