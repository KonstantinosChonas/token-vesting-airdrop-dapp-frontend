import React, { useState } from "react";
import { useWeb3React } from "@web3-react/core";
import { ethers } from "ethers";
import AirdropABI from "../../contracts/TokenAirdropABI.json";

export default function Airdrop() {
  const { account, library, active } = useWeb3React();
  const [merkleProof, setMerkleProof] = useState("");
  const [tokenAmount, setTokenAmount] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  const contractAddress = ethers.utils.getAddress(
    process.env.REACT_APP_AIRDROP_CONTRACT_ADDRESS
  );

  const handleTokenAmountChange = (event) => {
    const value = event.target.value;
    setTokenAmount(parseFloat(value).toFixed(18));
  };

  const validateMerkleProof = (proofInput) => {
    try {
      const proof = JSON.parse(proofInput);
      if (!Array.isArray(proof)) {
        return "Proof must be a JSON array";
      }
      if (proof.length === 0) {
        return "Proof cannot be empty";
      }
      if (!proof.every((p) => ethers.utils.isHexString(p) && p.length === 66)) {
        return "Each proof element must be a 32-byte hex string (0x...)";
      }
      return null;
    } catch (e) {
      return "Invalid JSON format";
    }
  };

  const verifyEligibility = async () => {
    if (!merkleProof) {
      alert("Please enter a Merkle proof");
      return;
    }

    const validationError = validateMerkleProof(merkleProof);
    if (validationError) {
      alert(validationError);
      return;
    }
    if (account && library) {
      try {
        const contract = new ethers.Contract(
          contractAddress,
          AirdropABI,
          library
        );
        const proofArray = JSON.parse(merkleProof);
        const isEligible = await contract.verify(
          account,
          ethers.utils.parseUnits(tokenAmount, 18),
          proofArray
        );
        setIsVerified(isEligible);
        if (isEligible) {
          alert("You are eligible for the airdrop!");
        } else {
          alert("Sorry, you are not eligible for the airdrop.");
        }
      } catch (error) {
        console.error("Error verifying eligibility:", error);
        alert(
          "Error verifying eligibility. Please check your inputs and try again."
        );
      }
    }
  };

  const claimAirdrop = async () => {
    if (account && library && isVerified) {
      try {
        const contract = new ethers.Contract(
          contractAddress,
          AirdropABI,
          library.getSigner()
        );
        const proofArray = JSON.parse(merkleProof);
        const tx = await contract.claim(
          account,
          ethers.utils.parseUnits(tokenAmount, 18),
          proofArray
        );
        await tx.wait();
        alert("Airdrop claimed successfully!");
        setIsVerified(false); // Reset verification after claiming
      } catch (error) {
        console.error("Error claiming airdrop:", error);
        alert("Error claiming airdrop. Please try again.");
      }
    }
  };

  return (
    <div className="container text-center " style={{ height: "75vh" }}>
      <div className="row  ">
        <div className="col">
          <h1 style={{ color: "#A0C878" }} className="display-6">
            Airdrop Claim
          </h1>
        </div>
      </div>
      <div className="row mt-5 justify-content-center">
        <div className="col-md-6">
          {active ? (
            <>
              <div className="mb-5 mt-5">
                <p className="display-6 fs-3">Check eligibility.</p>
              </div>
              <form className="mt-5">
                <div className="mb-3">
                  <label htmlFor="merkleProof" className="form-label">
                    Merkle Proof (JSON array)
                  </label>
                  <textarea
                    className="form-control"
                    id="merkleProof"
                    rows="4"
                    placeholder="Enter your Merkle proof JSON array here"
                    value={merkleProof}
                    onChange={(e) => setMerkleProof(e.target.value.trim())}
                    required
                  />
                  {merkleProof && validateMerkleProof(merkleProof) && (
                    <div className="text-danger mt-1">
                      {validateMerkleProof(merkleProof)}
                    </div>
                  )}
                </div>
                <div className="mb-3">
                  <label htmlFor="Amount" className="form-label">
                    Amount (MCT)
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
                </div>
                {!isVerified ? (
                  <button
                    onClick={verifyEligibility}
                    className="btn btn-outline-success"
                  >
                    Check Eligibility
                  </button>
                ) : (
                  <>
                    <button
                      onClick={claimAirdrop}
                      className="btn btn-success"
                      style={{ fontWeight: "bold" }}
                    >
                      Claim Airdrop
                    </button>
                    <p className="mt-2 text-success">
                      You are verified and eligible for the airdrop!
                    </p>
                  </>
                )}
              </form>
            </>
          ) : (
            <p className="display-6 mt-5">
              Please connect your wallet to claim your Airdrop tokens.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
