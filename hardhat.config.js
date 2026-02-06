require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.20",
  networks: {
    // We rename it to 'polygonMainnet' to bypass the broken V1 default
    polygonMainnet: {
      url: "https://polygon-rpc.com/",
      chainId: 137,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
  etherscan: {
    // We use your REAL API Key here
    apiKey: {
      polygonMainnet: "RW4WBN7WBGS2PIS2YW2T15IX82ZJ5APMVA", 
    },
    customChains: [
      {
        network: "polygonMainnet",
        chainId: 137,
        urls: {
          apiURL: "https://api.polygonscan.com/api",
          browserURL: "https://polygonscan.com"
        }
      }
    ]
  },
  sourcify: {
    enabled: true
  }
};