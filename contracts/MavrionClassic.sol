// SPDX-License-Identifier: MIT
pragma solidity 0.8.25;

import {TRC721} from "@openzeppelin/tron-contracts/token/TRC721/TRC721.sol";
import {TRC721URIStorage} from "@openzeppelin/tron-contracts/token/TRC721/extensions/TRC721URIStorage.sol";
import {Ownable} from "@openzeppelin/tron-contracts/access/Ownable.sol";

/// @title MAVRION CLASSIC
/// @notice Testnet-first TRC-721 collection contract. Minting is restricted to the collection owner.
contract MavrionClassic is TRC721, TRC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    constructor()
        TRC721("MAVRION CLASSIC", "MCLASSIC")
        Ownable(msg.sender)
    {}

    /// @notice Mint one collectible to a recipient using a previously published metadata URI.
    /// @dev The URI must be publicly retrievable before minting. This contract does not host files.
    function safeMint(address to, string memory uri)
        public
        onlyOwner
        returns (uint256 tokenId)
    {
        require(bytes(uri).length > 0, "Metadata URI required");
        require(bytes(uri).length <= 512, "Metadata URI too long");

        tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override(TRC721, TRC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(TRC721, TRC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
