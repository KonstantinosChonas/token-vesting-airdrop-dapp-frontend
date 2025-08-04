import React, { useEffect, useState } from "react";
import { useWeb3React } from "@web3-react/core";
import { injectedConnector, switchToSepolia } from "../utils/web3";

// export default function WalletConnectButton() {
//   const { activate, deactivate, active, account, error, chainId } =
//     useWeb3React();

//   useEffect(() => {
//     if (error) {
//       console.error("Error connecting to MetaMask:", error);
//     }
//   }, [error]);

export default function WalletConnectButton() {
  const { activate, deactivate, active, account, error, chainId } =
    useWeb3React();
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    if (typeof window.ethereum === "undefined") {
      setIsMetaMaskInstalled(false);
    }
  }, []);

  useEffect(() => {
    if (error) {
      console.error("Error connecting to MetaMask:", error);
      setIsConnecting(false);
    }
  }, [error]);

  useEffect(() => {
    if (active) {
      console.log("Connected account:", account);
      console.log("Current chain ID:", chainId);
      if (chainId !== process.env.REACT_APP_CHAIN_ID) {
        console.log("Not on Sepolia, attempting to switch...");
        switchToSepolia();
      }
    } else {
      console.log("Not connected");
    }
  }, [active, account, chainId]);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      if (chainId !== parseInt(process.env.REACT_APP_CHAIN_ID)) {
        await switchToSepolia();
      }
      await activate(injectedConnector);
    } catch (error) {
      console.error("Error on connect:", error);
      alert("Failed to connect: " + error.message);
    } finally {
      setIsConnecting(false);
    }
  };
  //   const handleConnect = async () => {
  //     try {
  //       // Check and switch chain first
  //       if (chainId !== parseInt(process.env.REACT_APP_CHAIN_ID)) {
  //         await switchToSepolia();
  //       }
  //       // Activate after ensuring correct chain
  //       await activate(injectedConnector);
  //     } catch (error) {
  //       console.error("Error on connect:", error);
  //     }
  //   };

  return (
    <div>
      {!isMetaMaskInstalled ? (
        <button
          className="btn btn-warning"
          onClick={() => window.open("https://metamask.io", "_blank")}
        >
          Install MetaMask
        </button>
      ) : active ? (
        <div>
          <button className="btn btn-outline-danger" onClick={deactivate}>
            {account
              ? `${account.slice(0, 6)}...${account.slice(-4)}`
              : "Disconnect"}
          </button>
        </div>
      ) : (
        <button
          className="btn btn-outline-success"
          onClick={handleConnect}
          disabled={isConnecting}
        >
          {isConnecting ? "Connecting..." : "Connect Wallet"}
        </button>
      )}
    </div>
  );
}
//   return (
//     <div>
//       {active ? (
//         <div>
//           <button className="btn btn-outline-danger" onClick={deactivate}>
//             {account}
//           </button>
//         </div>
//       ) : (
//         <button
//           className="btn btn-outline-success"
//           onClick={() => activate(injectedConnector)}
//         >
//           Connect Wallet
//         </button>
//       )}
//     </div>
//   );
// }
