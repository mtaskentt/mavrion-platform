module.exports = {
  // Compilation only. Testnet transactions are signed by the connected wallet in the app.
  compilers: {
    solc: {
      version: '0.8.25',
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  }
};
