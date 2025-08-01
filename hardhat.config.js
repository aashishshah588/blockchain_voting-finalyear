/**
 * @type import('hardhat/config').HardhatUserConfig
 */

require('dotenv').config();
require("@nomiclabs/hardhat-ethers");
require("@nomicfoundation/hardhat-ignition");

const { MEGAETH_API_URL, PRIVATE_KEY } = process.env;

module.exports = {
  solidity: "0.8.11",
  defaultNetwork: "megaeth",
  networks: {
    hardhat: {},
    megaeth: {
      url: process.env.API_URL,
      accounts: [`0x${PRIVATE_KEY}`],
      chainId: 6342, 
      gas: 2100000,
      gasPrice: 8000000000, 
    }
  },
};
