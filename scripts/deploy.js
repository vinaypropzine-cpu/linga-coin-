const hre = require("hardhat");

async function main() {
  // 1. Get your wallet
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  // 2. Deploy LingaCoin (Sending to your wallet)
  const lingaCoin = await hre.ethers.deployContract("LingaCoin", [deployer.address]);

  await lingaCoin.waitForDeployment();

  // 3. Print the result
  console.log("LingaCoin deployed to:", await lingaCoin.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});