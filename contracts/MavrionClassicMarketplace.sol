// SPDX-License-Identifier: MIT
pragma solidity 0.8.25;

interface IMavrionClassicNFT {
    function ownerOf(uint256 tokenId) external view returns (address);
    function transferFrom(address from, address to, uint256 tokenId) external;
    function tokenURI(uint256 tokenId) external view returns (string memory);
}

/// @notice Shasta testnet marketplace and founder's private collection offer vault.
contract MavrionClassicMarketplace {
    address public immutable founder;
    constructor(address founderWallet) {
        require(founderWallet != address(0), "Founder required");
        founder = founderWallet;
    }

    struct Listing { address seller; address nftContract; uint256 tokenId; uint256 priceSun; bool active; }
    struct ShowcaseItem { address nftContract; uint256 tokenId; bool active; }
    struct Offer { address buyer; address nftContract; uint256 tokenId; uint256 amountSun; bool active; }

    uint256 public nextListingId;
    mapping(uint256 => Listing) public listings;
    uint256 public showcaseCount;
    mapping(uint256 => ShowcaseItem) public showcaseAt;
    mapping(bytes32 => bool) public isShowcased;
    uint256 public offerCount;
    mapping(uint256 => Offer) public offers;
    mapping(address => uint256) public refunds;

    event ListingCreated(uint256 indexed listingId, address indexed seller, address indexed nftContract, uint256 tokenId, uint256 priceSun);
    event ListingPurchased(uint256 indexed listingId, address indexed buyer, uint256 priceSun);
    event ListingCancelled(uint256 indexed listingId);
    event ShowcaseAdded(uint256 indexed showcaseId, address indexed nftContract, uint256 indexed tokenId);
    event ShowcaseRemoved(uint256 indexed showcaseId);
    event OfferCreated(uint256 indexed offerId, address indexed buyer, address indexed nftContract, uint256 tokenId, uint256 amountSun);
    event OfferAccepted(uint256 indexed offerId, address indexed buyer, uint256 amountSun);
    event OfferDeclined(uint256 indexed offerId);
    event RefundWithdrawn(address indexed account, uint256 amountSun);

    modifier onlyFounder() { require(msg.sender == founder, "Founder only"); _; }

    function addToShowcase(address nftContract, uint256 tokenId) external onlyFounder returns (uint256 id) {
        require(nftContract.code.length > 0, "Invalid NFT contract");
        require(IMavrionClassicNFT(nftContract).ownerOf(tokenId) == founder, "Founder must own NFT");
        bytes32 key = keccak256(abi.encode(nftContract, tokenId));
        require(!isShowcased[key], "Already showcased");
        isShowcased[key] = true;
        id = showcaseCount++;
        showcaseAt[id] = ShowcaseItem(nftContract, tokenId, true);
        emit ShowcaseAdded(id, nftContract, tokenId);
    }

    function removeFromShowcase(uint256 id) external onlyFounder {
        ShowcaseItem storage item = showcaseAt[id];
        require(item.active, "Not showcased");
        item.active = false;
        isShowcased[keccak256(abi.encode(item.nftContract, item.tokenId))] = false;
        emit ShowcaseRemoved(id);
    }

    function makeOffer(address nftContract, uint256 tokenId) external payable returns (uint256 id) {
        require(msg.value > 0, "Offer must be positive");
        require(isShowcased[keccak256(abi.encode(nftContract, tokenId))], "Not in founder showcase");
        require(IMavrionClassicNFT(nftContract).ownerOf(tokenId) == founder, "Founder no longer owns NFT");
        id = offerCount++;
        offers[id] = Offer(msg.sender, nftContract, tokenId, msg.value, true);
        emit OfferCreated(id, msg.sender, nftContract, tokenId, msg.value);
    }

    function acceptOffer(uint256 id) external onlyFounder {
        Offer storage offer = offers[id];
        require(offer.active, "Offer inactive");
        require(IMavrionClassicNFT(offer.nftContract).ownerOf(offer.tokenId) == founder, "Founder no longer owns NFT");
        offer.active = false;
        IMavrionClassicNFT(offer.nftContract).transferFrom(founder, offer.buyer, offer.tokenId);
        (bool paid,) = payable(founder).call{value: offer.amountSun}("");
        require(paid, "Founder payment failed");
        emit OfferAccepted(id, offer.buyer, offer.amountSun);
    }

    function declineOffer(uint256 id) external onlyFounder {
        Offer storage offer = offers[id];
        require(offer.active, "Offer inactive");
        offer.active = false;
        refunds[offer.buyer] += offer.amountSun;
        emit OfferDeclined(id);
    }

    function cancelOffer(uint256 id) external {
        Offer storage offer = offers[id];
        require(offer.active && offer.buyer == msg.sender, "Cannot cancel offer");
        offer.active = false;
        refunds[msg.sender] += offer.amountSun;
        emit OfferDeclined(id);
    }

    function withdrawRefund() external {
        uint256 amount = refunds[msg.sender];
        require(amount > 0, "No refund");
        refunds[msg.sender] = 0;
        (bool sent,) = payable(msg.sender).call{value: amount}("");
        require(sent, "Refund transfer failed");
        emit RefundWithdrawn(msg.sender, amount);
    }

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
        require(item.active && msg.value == item.priceSun && msg.sender != item.seller, "Invalid purchase");
        item.active = false;
        (bool paid,) = payable(item.seller).call{value: msg.value}("");
        require(paid, "Seller payment failed");
        IMavrionClassicNFT(item.nftContract).transferFrom(address(this), msg.sender, item.tokenId);
        emit ListingPurchased(listingId, msg.sender, msg.value);
    }

    function cancelListing(uint256 listingId) external {
        Listing storage item = listings[listingId];
        require(item.active && item.seller == msg.sender, "Cannot cancel listing");
        item.active = false;
        IMavrionClassicNFT(item.nftContract).transferFrom(address(this), msg.sender, item.tokenId);
        emit ListingCancelled(listingId);
    }
}
