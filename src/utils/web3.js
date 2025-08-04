import { InjectedConnector } from "@web3-react/injected-connector";
import { Web3Provider } from "@ethersproject/providers";

export const injectedConnector = new InjectedConnector({
  supportedChainIds: [11155111], // Sepolia testnet chain ID
});

export function getLibrary(provider) {
  if (!provider) {
    console.warn(
      "No provider found. MetaMask or another wallet may not be installed."
    );
    return null;
    // console.error(
    //   "No provider found. Ensure MetaMask or another wallet is installed."
    // );
    // throw new Error("No provider available");
  }
  const library = new Web3Provider(provider);
  library.pollingInterval = 12000;
  return library;
}

export async function switchToSepolia() {
  if (!window.ethereum) {
    console.warn("MetaMask is not installed");
    return false;
  }
  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: "0xaa36a7" }], // chainId must be in hexadecimal numbers
    });
  } catch (error) {
    // This error code indicates that the chain has not been added to MetaMask
    if (error.code === 4902) {
      try {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: "0xaa36a7",
              chainName: "Sepolia Testnet",
              nativeCurrency: {
                name: "Sepolia Ether",
                symbol: "SEP",
                decimals: 18,
              },
              rpcUrls: ["https://rpc.sepolia.org "],
              blockExplorerUrls: ["https://sepolia.etherscan.io "],
            },
          ],
        });
      } catch (addError) {
        console.error("Error adding Sepolia network", addError);
      }
    }
    console.error("Error switching to Sepolia network:", error);
  }
}
