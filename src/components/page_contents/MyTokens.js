import React, { useState } from "react";
import { useWeb3React } from "@web3-react/core";
import { ethers } from "ethers";
import MyTokenABI from "../../contracts/MyTokenABI.json";

export default function MyTokens() {
  const { account, library, active } = useWeb3React();
  const [balance, setBalance] = useState(null);
  const [tokenAmount, setTokenAmount] = useState("");
  const [isCheckingBalance, setIsCheckingBalance] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const contractAddress = ethers.utils.getAddress(
    process.env.REACT_APP_TOKEN_CONTRACT_ADDRESS
  );

  const getBalance = async () => {
    if (account && library) {
      setIsCheckingBalance(true);
      try {
        const contract = new ethers.Contract(
          contractAddress,
          MyTokenABI,
          library
        );
        const balance = await contract.balanceOf(account);
        setBalance(ethers.utils.formatUnits(balance, 18));
      } catch (error) {
        console.error("Error fetching balance:", error);
        setBalance("Error fetching balance");
      } finally {
        setIsCheckingBalance(false);
      }
    } else {
      setBalance("Please connect your wallet");
    }
  };

  const sendTokens = async (event) => {
    event.preventDefault();
    const recipientAddress = event.target.walletAddress.value;
    const tokenAmount = event.target.tokenAmount.value;

    if (account && library) {
      setIsSending(true);
      try {
        const contract = new ethers.Contract(
          contractAddress,
          MyTokenABI,
          library.getSigner()
        );
        const amountInWei = ethers.utils.parseUnits(tokenAmount, 18);
        const transaction = await contract.transfer(
          recipientAddress,
          amountInWei
        );
        await transaction.wait();
        alert("Tokens sent successfully!");
      } catch (error) {
        console.error("Error sending tokens:", error);
        alert("Error sending tokens");
      } finally {
        setIsSending(false);
      }
    } else {
      alert("Please connect your wallet");
    }
  };

  const handleTokenAmountChange = (event) => {
    const value = event.target.value;
    setTokenAmount(parseFloat(value).toFixed(18));
  };

  return (
    <div className="container text-center " style={{ height: "75vh" }}>
      <div className="row  ">
        <div className="col">
          <h1 style={{ color: "#A0C878" }} className="display-6">
            My Tokens
          </h1>
        </div>
      </div>
      <div className="row mt-5 justify-content-center">
        <div className="col-md- col-lg-6">
          {active ? (
            <>
              <div className="row justify-content-center mb-3 mt-5">
                <div className="col-sm-6">
                  <div className="input-group mb-3 mt-5">
                    <span className="input-group-text" id="basic-addon1">
                      Balance
                    </span>
                    <span
                      className="form-control"
                      aria-describedby="basic-addon1"
                    >
                      {balance !== null && (
                        <div className="mt-2 ">{balance} MCT</div>
                      )}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <button
                  onClick={getBalance}
                  className="btn btn-outline-info"
                  disabled={isCheckingBalance}
                >
                  {isCheckingBalance ? "Checking..." : "Check Balance"}
                </button>
              </div>
              <form className="mt-5" onSubmit={sendTokens}>
                <div className="mb-3">
                  <label htmlFor="walletAddress" className="form-label">
                    Recipient Address
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="walletAddress"
                    aria-describedby="walletHelp"
                    pattern="^0x[a-fA-F0-9]{40}$"
                    required
                  />
                  <div id="walletHelp" className="form-text">
                    Enter a valid hex address (e.g.,
                    0x1234567890abcdef1234567890abcdef12345678).
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="tokenAmount" className="form-label">
                    Token Amount
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="tokenAmount"
                    min="0"
                    step="0.000000000000000001"
                    value={tokenAmount}
                    onChange={handleTokenAmountChange}
                    required
                  />
                  <div id="tokenAmount help" className="form-text">
                    You can send fractional amounts (up to 18 decimal places).
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn btn-outline-primary"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : "Send"}
                </button>
              </form>
            </>
          ) : (
            <p className="display-6 mt-5">
              Please connect your wallet to check your balance and transfer
              tokens.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
