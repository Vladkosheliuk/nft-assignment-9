const { ethers } = require("hardhat");

async function main() {
  const Contract = await ethers.getContractFactory("GameCharacterCollectionERC1155");
  const contract = await Contract.deploy();

  await contract.waitForDeployment();

  console.log("GameCharacterCollectionERC1155 deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});