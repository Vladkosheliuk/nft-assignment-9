const { ethers } = require("hardhat");

const CONTRACT_ADDRESS = "0x11c32E51CD07B0ea38d2fFc0c6A29FfDD87D4554";
const OWNER_WALLET = "0xd42f85A81Ed6971Ee7bd8E3D2727cc55E06b1823";

const metadataURIs = [
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/0.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/1.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/2.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/3.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/4.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/5.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/6.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/7.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/8.json",
  "ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/9.json"
];

async function main() {
  const contract = await ethers.getContractAt(
    "GameCharacterCollectionERC1155",
    CONTRACT_ADDRESS
  );

  for (let i = 0; i < metadataURIs.length; i++) {
    const tx = await contract.setTokenURI(i, metadataURIs[i]);
    await tx.wait();
    console.log(`Set URI for character ${i}:`, tx.hash);
  }

  const ids = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const amounts = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1];

  const mintTx = await contract.batchMintCharacters(
    OWNER_WALLET,
    ids,
    amounts,
    "0x"
  );

  await mintTx.wait();

  console.log("10 ERC1155 characters minted by batch mint");
  console.log("Batch mint tx:", mintTx.hash);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});