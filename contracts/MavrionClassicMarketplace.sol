// SPDX-License-Identifier: MIT
pragma solidity 0.8.25;

interface IMavrionClassicNFT {
 function ownerOf(uint256 tokenId) external view returns(address);
 function transferFrom(address from,address to,uint256 tokenId) external;
 function tokenURI(uint256 tokenId) external view returns(string memory);
}

contract MavrionClassicMarketplace {
 address public immutable founder;
 constructor(address founderWallet){require(founderWallet!=address(0),"Founder required");founder=founderWallet;}

 struct Listing{address seller;address nftContract;uint256 tokenId;uint256 priceSun;bool active;}
 struct ShowcaseItem{address nftContract;uint256 tokenId;bool active;}
 struct Offer{address buyer;address nftContract;uint256 tokenId;uint256 amountSun;bool active;}
 struct PortfolioItem{address creator;address nftContract;uint256 tokenId;bool active;}

 uint256 public nextListingId;mapping(uint256=>Listing) public listings;
 uint256 public showcaseCount;mapping(uint256=>ShowcaseItem) public showcaseAt;mapping(bytes32=>bool) public isShowcased;
 uint256 public offerCount;mapping(uint256=>Offer) public offers;mapping(address=>uint256) public refunds;
 uint256 public portfolioCount;mapping(uint256=>PortfolioItem) public portfolioAt;
 mapping(bytes32=>bool) public isInPortfolio;
 mapping(address=>string) public profileName;

 event ListingCreated(uint256 indexed listingId,address indexed seller,address indexed nftContract,uint256 tokenId,uint256 priceSun);
 event ListingPurchased(uint256 indexed listingId,address indexed buyer,uint256 priceSun);event ListingCancelled(uint256 indexed listingId);
 event ShowcaseAdded(uint256 indexed showcaseId,address indexed nftContract,uint256 indexed tokenId);event ShowcaseRemoved(uint256 indexed showcaseId);
 event OfferCreated(uint256 indexed offerId,address indexed buyer,address indexed nftContract,uint256 tokenId,uint256 amountSun);
 event OfferAccepted(uint256 indexed offerId,address indexed buyer,uint256 amountSun);event OfferDeclined(uint256 indexed offerId);event RefundWithdrawn(address indexed account,uint256 amountSun);
 event PortfolioAdded(uint256 indexed itemId,address indexed creator,address indexed nftContract,uint256 tokenId);
 event PortfolioRemoved(uint256 indexed itemId,address indexed creator);
 event ProfileUpdated(address indexed creator,string displayName);

 modifier onlyFounder(){require(msg.sender==founder,"Founder only");_;}

 function setProfile(string calldata displayName) external {
  require(bytes(displayName).length<=40,"Name too long");
  profileName[msg.sender]=displayName;
  emit ProfileUpdated(msg.sender,displayName);
 }
 function addToPortfolio(address nftContract,uint256 tokenId) external returns(uint256 id){
  require(nftContract.code.length>0,"Invalid NFT");
  require(IMavrionClassicNFT(nftContract).ownerOf(tokenId)==msg.sender,"Not NFT owner");
  bytes32 key=keccak256(abi.encode(msg.sender,nftContract,tokenId));
  require(!isInPortfolio[key],"Already in portfolio");
  isInPortfolio[key]=true;id=portfolioCount++;
  portfolioAt[id]=PortfolioItem(msg.sender,nftContract,tokenId,true);
  emit PortfolioAdded(id,msg.sender,nftContract,tokenId);
 }
 function removeFromPortfolio(uint256 id) external {
  PortfolioItem storage item=portfolioAt[id];
  require(item.active&&item.creator==msg.sender,"Not portfolio owner");
  item.active=false;isInPortfolio[keccak256(abi.encode(msg.sender,item.nftContract,item.tokenId))]=false;
  emit PortfolioRemoved(id,msg.sender);
 }

 function addToShowcase(address nftContract,uint256 tokenId) external onlyFounder returns(uint256 id){
  require(nftContract.code.length>0,"Invalid NFT");
  require(IMavrionClassicNFT(nftContract).ownerOf(tokenId)==founder,"Founder must own NFT");
  bytes32 key=keccak256(abi.encode(nftContract,tokenId));require(!isShowcased[key],"Already showcased");
  isShowcased[key]=true;id=showcaseCount++;showcaseAt[id]=ShowcaseItem(nftContract,tokenId,true);emit ShowcaseAdded(id,nftContract,tokenId);
 }
 function removeFromShowcase(uint256 id) external onlyFounder{ShowcaseItem storage item=showcaseAt[id];require(item.active,"Not showcased");item.active=false;isShowcased[keccak256(abi.encode(item.nftContract,item.tokenId))]=false;emit ShowcaseRemoved(id);}
 function makeOffer(address nftContract,uint256 tokenId) external payable returns(uint256 id){require(msg.value>0,"Offer must be positive");require(isShowcased[keccak256(abi.encode(nftContract,tokenId))],"Not in founder showcase");require(IMavrionClassicNFT(nftContract).ownerOf(tokenId)==founder,"Founder no longer owns NFT");id=offerCount++;offers[id]=Offer(msg.sender,nftContract,tokenId,msg.value,true);emit OfferCreated(id,msg.sender,nftContract,tokenId,msg.value);}
 function acceptOffer(uint256 id) external onlyFounder{Offer storage o=offers[id];require(o.active,"Offer inactive");require(IMavrionClassicNFT(o.nftContract).ownerOf(o.tokenId)==founder,"Founder no longer owns NFT");o.active=false;IMavrionClassicNFT(o.nftContract).transferFrom(founder,o.buyer,o.tokenId);(bool paid,)=payable(founder).call{value:o.amountSun}("");require(paid,"Payment failed");emit OfferAccepted(id,o.buyer,o.amountSun);}
 function declineOffer(uint256 id) external onlyFounder{Offer storage o=offers[id];require(o.active,"Offer inactive");o.active=false;refunds[o.buyer]+=o.amountSun;emit OfferDeclined(id);}
 function cancelOffer(uint256 id) external{Offer storage o=offers[id];require(o.active&&o.buyer==msg.sender,"Cannot cancel");o.active=false;refunds[msg.sender]+=o.amountSun;emit OfferDeclined(id);}
 function withdrawRefund() external{uint256 amount=refunds[msg.sender];require(amount>0,"No refund");refunds[msg.sender]=0;(bool sent,)=payable(msg.sender).call{value:amount}("");require(sent,"Refund failed");emit RefundWithdrawn(msg.sender,amount);}
 function createListing(address nftContract,uint256 tokenId,uint256 priceSun) external returns(uint256 id){require(nftContract.code.length>0&&priceSun>0,"Invalid listing");require(IMavrionClassicNFT(nftContract).ownerOf(tokenId)==msg.sender,"Not owner");id=nextListingId++;listings[id]=Listing(msg.sender,nftContract,tokenId,priceSun,true);IMavrionClassicNFT(nftContract).transferFrom(msg.sender,address(this),tokenId);emit ListingCreated(id,msg.sender,nftContract,tokenId,priceSun);}
 function purchase(uint256 id) external payable{Listing storage item=listings[id];require(item.active&&msg.value==item.priceSun&&msg.sender!=item.seller,"Invalid purchase");item.active=false;(bool paid,)=payable(item.seller).call{value:msg.value}("");require(paid,"Seller payment failed");IMavrionClassicNFT(item.nftContract).transferFrom(address(this),msg.sender,item.tokenId);emit ListingPurchased(id,msg.sender,msg.value);}
 function cancelListing(uint256 id) external{Listing storage item=listings[id];require(item.active&&item.seller==msg.sender,"Cannot cancel");item.active=false;IMavrionClassicNFT(item.nftContract).transferFrom(address(this),msg.sender,item.tokenId);emit ListingCancelled(id);}
}