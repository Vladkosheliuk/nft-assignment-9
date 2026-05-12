const { ethers } = require("hardhat");

async function main() {
  const Contract = await ethers.getContractFactory("SoulboundVisitCardERC721");
  const contract = await Contract.deploy();

  await contract.waitForDeployment();

  console.log("SoulboundVisitCardERC721 deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});