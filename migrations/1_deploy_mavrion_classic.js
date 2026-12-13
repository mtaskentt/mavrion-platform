const MavrionClassic = artifacts.require("MavrionClassic");

module.exports = function (deployer) {
  deployer.deploy(MavrionClassic);
};
