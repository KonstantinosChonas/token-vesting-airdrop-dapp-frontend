import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { Web3ReactProvider } from "@web3-react/core";
import { getLibrary } from "./utils/web3";
import "bootstrap/dist/css/bootstrap.min.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
// Check if window.ethereum is available before rendering
const renderApp = () => {
  root.render(
    <Web3ReactProvider getLibrary={getLibrary}>
      <App />
    </Web3ReactProvider>
  );
};

if (window.ethereum) {
  renderApp();
} else {
  console.warn(
    "MetaMask or other Ethereum wallet not detected. Some features may be unavailable."
  );
  renderApp(); // Render the app anyway, but without Web3 functionality
}
// } else {
//   // Wait for window.ethereum to be injected (e.g., by MetaMask)
//   window.addEventListener("ethereum#initialized", renderApp, { once: true });
//   // Fallback in case MetaMask doesn't load within 3 seconds
//   setTimeout(renderApp, 3000);
// }

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
