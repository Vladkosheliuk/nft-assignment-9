const { ethers } = require("hardhat");

const CONTRACT_ADDRESS = "0x11c32E51CD07B0ea38d2fFc0c6A29FfDD87D4554";
const STUDENT_WALLET = "0xd42f85A81Ed6971Ee7bd8E3D2727cc55E06b1823";

async function main() {
  const [owner] = await ethers.getSigners();

  const contract = await ethers.getContractAt(
    "GameCharacterCollectionERC1155",
    CONTRACT_ADDRESS
  );

  const ids = [0, 1];
  const amounts = [1, 1];

  const tx = await contract.safeBatchTransferFrom(
    owner.address,
    STUDENT_WALLET,
    ids,
    amounts,
    "0x"
  );

  await tx.wait();

  console.log("Batch transfer completed");
  console.log("Batch transfer tx:", tx.hash);
  console.log("Transferred token IDs:", ids);
  console.log("Student wallet:", STUDENT_WALLET);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});