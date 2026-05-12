# NFT Assignment 9 – ERC-721 Soulbound NFT and ERC-1155 Collection

## Student Wallet

`0xd42f85A81Ed6971Ee7bd8E3D2727cc55E06b1823`

---

# 1. ERC-721 Soulbound Student Visit Card

## Overview

The ERC-721 contract was implemented using OpenZeppelin ERC721 standards.
The NFT represents a unique soulbound student visit card.

Features:

* only the contract owner can mint NFTs
* one NFT per student wallet
* transfers and approvals are disabled
* metadata stored on IPFS
* includes image and student attributes

## Contract

Contract name:
`SoulboundVisitCardERC721.sol`

Contract address:
`0x4982b77832932b4F4F9623aECf1b36FBcB2881fE`

Explorer:
https://scan.test2.btcs.network/address/0x4982b77832932b4F4F9623aECf1b36FBcB2881fE

## Metadata

IPFS URI:
`ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc721/visit-card.json`

Gateway URL:
https://gateway.pinata.cloud/ipfs/bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc721/visit-card.json

Metadata includes:

* studentName
* studentID
* course
* year
* unique image URI

## Soulbound Implementation

The contract overrides:

* approve()
* setApprovalForAll()
* transferFrom()
* safeTransferFrom()

This prevents transfers and approvals after minting.

## Mint Transaction

https://scan.test2.btcs.network/tx/0x8a3642e064294cc97d1b2673d37714191f591e858586f3ba401d265c31a755fe

---

# 2. ERC-1155 Game Character Collection

## Overview

The ERC-1155 contract was implemented using OpenZeppelin ERC1155 standards.

The collection contains 10 distinct game character NFTs.

Features:

* batch minting
* batch transfers
* unique metadata for each token ID
* metadata stored on IPFS
* supports normal transfers and approvals

## Contract

Contract name:
`GameCharacterCollectionERC1155.sol`

Contract address:
`0x11c32E51CD07B0ea38d2fFc0c6A29FfDD87D4554`

Explorer:
https://scan.test2.btcs.network/address/0x11c32E51CD07B0ea38d2fFc0c6A29FfDD87D4554

## Character Collection

* Fire Knight
* Water Mage
* Forest Archer
* Shadow Rogue
* Light Paladin
* Thunder Warrior
* Ice Guardian
* Lava Beast
* Wind Assassin
* Crystal Dragon

Each token contains:

* unique image URI
* attributes such as color, strength, speed, and rarity

## Metadata

IPFS URI:
`ipfs://bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy`

Gateway Example:
https://gateway.pinata.cloud/ipfs/bafybeielpzdzjipne56zbwjrxv5xx6mnxops5x4xkqlxjjmvpev42o4zjy/erc1155/0.json

## Batch Mint Transaction

https://scan.test2.btcs.network/tx/0x71a04c4a487c53ab58656d5f32d2a8508a8ed4bc8f40482edbca1322a854a181

## Batch Transfer Transaction

https://scan.test2.btcs.network/tx/0x57e37b4879c2d967857015500aaae87cbfa9ee24539e2ac86b64c1ecf8ee70eb

---

# 3. Technical Implementation

## Solidity Version

`0.8.28`

## Libraries Used

* OpenZeppelin ERC721
* OpenZeppelin ERC1155
* OpenZeppelin Ownable

## Security Features

Implemented security measures:

* access control using Ownable
* soulbound restrictions for ERC-721
* validation checks during minting
* IPFS metadata storage
* standard-compliant NFT metadata

---

# 4. Deployment and Testing

Deployment and testing were performed using:

* Hardhat
* Ethers.js
* Core Blockchain Testnet 2

Deployment scripts:

* deploy-erc721.js
* deploy-erc1155.js

Minting scripts:

* mint-visit-card.js
* mint-characters.js
* batch-transfer-characters.js

---

# 5. Conclusion

This assignment demonstrates:

* implementation of ERC-721 soulbound NFTs
* implementation of ERC-1155 NFT collections
* IPFS metadata integration
* batch minting and transfers
* secure NFT access control mechanisms
