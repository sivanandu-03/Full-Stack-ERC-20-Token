const hre = require("hardhat");

async function main() {
  const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
  const faucet = await Faucet.deploy(hre.ethers.ZeroAddress);
  await faucet.waitForDeployment();

  const Token = await hre.ethers.getContractFactory("FaucetToken");
  const token = await Token.deploy(await faucet.getAddress());
  await token.waitForDeployment();

  console.log("Token:", await token.getAddress());
  console.log("Faucet:", await faucet.getAddress());
}

main();
