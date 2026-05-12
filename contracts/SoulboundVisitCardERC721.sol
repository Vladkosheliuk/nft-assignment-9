// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SoulboundVisitCardERC721 is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;
    mapping(address => bool) public hasVisitCard;

    constructor() ERC721("Soulbound Student Visit Card", "SSVC") Ownable(msg.sender) {}

    function mintVisitCard(address student, string memory metadataURI) external onlyOwner {
        require(student != address(0), "invalid student");
        require(!hasVisitCard[student], "student already has card");

        uint256 tokenId = _nextTokenId;
        _nextTokenId += 1;

        hasVisitCard[student] = true;

        _safeMint(student, tokenId);
        _setTokenURI(tokenId, metadataURI);
    }

    function approve(address, uint256) public pure override(ERC721, IERC721) {
        revert("soulbound: approvals disabled");
    }

    function setApprovalForAll(address, bool) public pure override(ERC721, IERC721) {
        revert("soulbound: approvals disabled");
    }

    function transferFrom(address, address, uint256) public pure override(ERC721, IERC721) {
        revert("soulbound: transfers disabled");
    }

    function safeTransferFrom(address, address, uint256, bytes memory) public pure override(ERC721, IERC721) {
        revert("soulbound: transfers disabled");
    }

    function tokenURI(uint256 tokenId) public view override(ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}