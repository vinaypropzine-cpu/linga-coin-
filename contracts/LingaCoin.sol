// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/*
 * Linga Coin (LINGA)
 * Network: Polygon PoS
 * Total Supply: 10,000,008 LINGA
 * Decimals: 18
 * OpenZeppelin v5.0 Version
 */

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol"; // NOTE: Path changed to 'utils'

contract LingaCoin is ERC20, Ownable, Pausable {

    uint256 public constant MAX_SUPPLY = 10_000_000_008 * 10 ** 18;

    // NOTE: Ownable now requires passing the initial owner (msg.sender)
    constructor(address treasuryWallet) 
        ERC20("Linga Coin", "LINGA") 
        Ownable(msg.sender) 
    {
        require(treasuryWallet != address(0), "Invalid treasury address");

        // Mint entire supply to deployer
        _mint(msg.sender, MAX_SUPPLY);
    }

    // Emergency pause (owner only)
    function pause() external onlyOwner {
        _pause();
    }

    // Resume transfers
    function unpause() external onlyOwner {
        _unpause();
    }

    // v5.0 UPDATE: _beforeTokenTransfer is removed. 
    // We override _update to inject the 'whenNotPaused' check.
    function _update(
        address from, 
        address to, 
        uint256 value
    ) internal override(ERC20) whenNotPaused {
        super._update(from, to, value);
    }
}