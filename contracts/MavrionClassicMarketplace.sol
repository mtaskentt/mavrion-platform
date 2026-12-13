// SPDX-License-Identifier: MIT
pragma solidity 0.8.25;

/// @notice Minimal TRC-721 interface used by the MAVRION CLASSIC test marketplace.
interface IMavrionClassicNFT {
    function ownerOf(uint256 tokenId) external view returns (address);
    function transferFrom(address from, address to, uint256 tokenId) external;
    function tokenURI(uint256 tokenId) external view returns (string memory);
}

/// @title MAVRION CLASSIC Marketplace
/// @notice Fixed-price native TRX escrow marketplace. Deploy and test on Shasta first.
contract MavrionClassicMarketplace {
    struct Listing {
        address seller;
        address nftContract;
        uint256 tokenId;
        uint256 priceSun;
        bool active;
    }

    uint256 public nextListingId;
    mapping(uint256 => Listing) public listings;

    event ListingCreated(uint256 indexed listingId, address indexed seller, address indexed nftContract, uint256 tokenId, uint256 priceSun);
    event ListingPurchased(uint256 indexed listingId, address indexed buyer, uint256 priceSun);
    event ListingCancelled(uint256 indexed listingId);

    function createListing(address nftContract, uint256 tokenId, uint256 priceSun) external returns (uint256 listingId) {
        require(nftContract.code.length > 0, "Invalid NFT contract");
        require(priceSun > 0, "Price required");
        require(IMavrionClassicNFT(nftContract).ownerOf(tokenId) == msg.sender, "Not token owner");
        listingId = nextListingId++;
        listings[listingId] = Listing(msg.sender, nftContract, tokenId, priceSun, true);
        IMavrionClassicNFT(nftContract).transferFrom(msg.sender, address(this), tokenId);
        emit ListingCreated(listingId, msg.sender, nftContract, tokenId, priceSun);
    }

    function purchase(uint256 listingId) external payable {
        Listing storage item = listings[listingId];
        require(item.active, "Listing inactive");
        require(msg.value == item.priceSun, "Incorrect TRX amount");
        require(msg.sender != item.seller, "Seller cannot buy");
        item.active = false;
        (bool paid,) = payable(item.seller).call{value: msg.value}("");
        require(paid, "Seller payment failed");
        IMavrionClassicNFT(item.nftContract).transferFrom(address(this), msg.sender, item.tokenId);
        emit ListingPurchased(listingId, msg.sender, msg.value);
    }

    function cancelListing(uint256 listingId) external {
        Listing storage item = listings[listingId];
        require(item.active, "Listing inactive");
        require(item.seller == msg.sender, "Not listing seller");
        item.active = false;
        IMavrionClassicNFT(item.nftContract).transferFrom(address(this), msg.sender, item.tokenId);
        emit ListingCancelled(listingId);
    }
}
