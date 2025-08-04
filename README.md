# Token Vesting & Airdrop DApp

A decentralized application for managing token vesting schedules and claiming airdrops, built with React and Ethereum smart contracts.

![DApp Interface Preview](https://via.placeholder.com/800x400.png?text=DApp+Interface+Preview)

## Features

- 🦊 MetaMask wallet integration
- 📜 View vesting schedules with cliff/duration periods
- 🎁 Claim vested tokens directly from the UI
- 💰 Check token balances and transfer tokens
- ✅ Merkle proof verification for airdrops
- 📅 Human-readable date formatting
- 🔄 Automatic balance refresh after transactions
- 🛡 Error boundaries and network validation

## Prerequisites

- Node.js v16+
- npm v9+
- MetaMask browser extension
- Sepolia testnet setup in MetaMask

## Installation

```bash
git clone https://github.com/your-username/token-vesting-airdrop-dapp.git
cd token-vesting-airdrop-dapp
npm install
```

## Configuration

Create a .env file in the root directory with:

```ini

REACT_APP_TOKEN_CONTRACT_ADDRESS=0x5C4Ce5240D563f76cA2af86dff446eb888897Ad5
REACT_APP_AIRDROP_CONTRACT_ADDRESS=0xE6C8d1770846FB0cDCCDD84d6163F663C3f56285
REACT_APP_VESTING_CONTRACT_ADDRESS=0x0B549f2c07Bccd36E2CD82bdCEF35ac2694DEFF9
REACT_APP_CHAIN_ID=11155111
```

## Running the App

```bash
npm start
```

## Tech Stack

- React.js
- Web3React (Wallet Connectivity)
- ethers.js (Blockchain Interactions)
- Bootstrap (UI Components)
- React Router (Navigation)
- Smart Contracts

| Contract    | Address                                    |
| ----------- | ------------------------------------------ |
| ERC20 Token | 0x5C4Ce5240D563f76cA2af86dff446eb888897Ad5 |
| Airdrop     | 0xE6C8d1770846FB0cDCCDD84d6163F663C3f56285 |
| Vesting     | 0x0B549f2c07Bccd36E2CD82bdCEF35ac2694DEFF9 |

## Folder Structure

```plainText
src/
├── components/
│   ├── page_contents/      # Main page components
│   ├── NavigationComponent.js
│   └── WalletConnectButton.js
├── contracts/              # ABI files
├── utils/                  # Web3 helpers
├── App.js                  # Root component
└── index.js                # Entry point
```

## Contributing

1. Fork the repository
2. Create your feature branch (git checkout -b feature/amazing-feature)
3. Commit your changes (git commit -m 'Add some amazing feature')
4. Push to the branch (git push origin feature/amazing-feature)
5. Open a Pull Request

## License

Distributed under the MIT License. See LICENSE for more information.

## Acknowledgements

Create React App
web3-react
ethers.js
Bootstrap
