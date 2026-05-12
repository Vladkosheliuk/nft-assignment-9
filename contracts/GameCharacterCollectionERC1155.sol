// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GameCharacterCollectionERC1155 is ERC1155, Ownable {
    uint256 public constant CHARACTER_COUNT = 10;

    mapping(uint256 => string) private _tokenURIs;

    constructor() ERC1155("") Ownable(msg.sender) {}

    function setTokenURI(uint256 id, string memory tokenURI_) external onlyOwner {
        require(id < CHARACTER_COUNT, "invalid character id");
        _tokenURIs[id] = tokenURI_;
        emit URI(tokenURI_, id);
    }

    function uri(uint256 id) public view override returns (string memory) {
        require(id < CHARACTER_COUNT, "invalid character id");
        return _tokenURIs[id];
    }

    function mintCharacter(
        address to,
        uint256 id,
        uint256 amount,
        bytes memory data
    ) external onlyOwner {
        require(id < CHARACTER_COUNT, "invalid character id");
        _mint(to, id, amount, data);
    }

    function batchMintCharacters(
        address to,
        uint256[] memory ids,
        uint256[] memory amounts,
        bytes memory data
    ) external onlyOwner {
        require(ids.length == amounts.length, "length mismatch");

        for (uint256 i = 0; i < ids.length; i++) {
            require(ids[i] < CHARACTER_COUNT, "invalid character id");
        }

        _mintBatch(to, ids, amounts, data);
    }
}