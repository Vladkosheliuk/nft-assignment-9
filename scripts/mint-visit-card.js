const { ethers } = require("hardhat");

const CONTRACT_ADDRESS = "0x4982b77832932b4F4F9623aECf1b36FBcB2881fE";
const STUDENT_WALLET = "0xd42f85A81Ed6971Ee7bd8E3D2727cc55E06b1823";
const METADATA_URI = "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc721/visit-card.json";

async function main() {
  const contract = await ethers.getContractAt(
    "SoulboundVisitCardERC721",
    CONTRACT_ADDRESS
  );

  const tx = await contract.mintVisitCard(STUDENT_WALLET, METADATA_URI);
  await tx.wait();

  console.log("Visit card minted");
  console.log("Mint tx:", tx.hash);
  console.log("Student wallet:", STUDENT_WALLET);
  console.log("Metadata URI:", METADATA_URI);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});