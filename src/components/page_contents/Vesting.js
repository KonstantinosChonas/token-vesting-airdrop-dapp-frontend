import React, { useState, useEffect } from "react";
import { useWeb3React } from "@web3-react/core";
import { ethers } from "ethers";
import TokenVestingABI from "../../contracts/TokenVestingABI.json";

export default function Vesting() {
  const { account, library, active } = useWeb3React();
  const [vestingSchedules, setVestingSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isClaiming, setIsClaiming] = useState(false);

  const contractAddress = ethers.utils.getAddress(
    process.env.REACT_APP_VESTING_CONTRACT_ADDRESS
  );

  useEffect(() => {
    if (active && account) {
      fetchVestingSchedules();
    }
  }, [active, account]);

  const fetchVestingSchedules = async () => {
    if (account && library) {
      setLoading(true);
      setMessage("");
      try {
        const contract = new ethers.Contract(
          contractAddress,
          TokenVestingABI,
          library
        );

        const vestingIds = await contract.getVestingIdsForBeneficiary(account);
        const schedules = await Promise.all(
          vestingIds.map(async (id) => {
            const schedule = await contract.vestingSchedules(id);
            const releasable = await contract.releasableAmount(id);
            return { id, ...schedule, releasable };
          })
        );

        setVestingSchedules(schedules);
        if (schedules.length === 0) {
          setMessage("No vesting schedules found for your address.");
        }
      } catch (error) {
        console.error("Error fetching vesting schedules:", error);
        setMessage("Error fetching vesting schedules.");
      }
      setLoading(false);
    }
  };

  const claimTokens = async (vestingId, releasableAmount) => {
    if (account && library) {
      setIsClaiming(true);
      setMessage("");
      try {
        const contract = new ethers.Contract(
          contractAddress,
          TokenVestingABI,
          library.getSigner()
        );

        const tx = await contract.claim(vestingId);
        setMessage(`Transaction Pending: ${tx.hash}`);
        await tx.wait();
        setMessage(
          `Successfully claimed ${ethers.utils.formatUnits(
            releasableAmount,
            18
          )} MCT!`
        );
        fetchVestingSchedules(); // Refresh schedules after claiming
      } catch (error) {
        console.error("Error claiming tokens:", error);
        setMessage("Error claiming tokens. Please try again.");
      } finally {
        setIsClaiming(false);
      }
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getVestingStatus = (schedule) => {
    const now = Math.floor(Date.now() / 1000);
    if (now < schedule.start.toNumber() + schedule.cliff.toNumber()) {
      return `Cliff Period: No tokens until ${formatDate(
        schedule.start.toNumber() + schedule.cliff.toNumber()
      )}`;
    } else if (now < schedule.start.toNumber() + schedule.duration.toNumber()) {
      return "Ongoing Vesting";
    } else {
      return "Fully Vested";
    }
  };

  return (
    <div className="container">
      <h1 className="text-center mb-4 display-6" style={{ color: "#A0C878" }}>
        Token Vesting
      </h1>
      {active ? (
        loading ? (
          <p className="text-center">Loading vesting schedules...</p>
        ) : vestingSchedules.length > 0 ? (
          <div className="row">
            {vestingSchedules.map((schedule) => (
              <div key={schedule.id} className="col-md-6 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">
                      Vesting Schedule (ID: {schedule.id.toString().slice(0, 6)}
                      ...{schedule.id.toString().slice(-4)})
                    </h5>
                    <p>
                      <strong>Total Tokens:</strong>{" "}
                      {ethers.utils.formatUnits(schedule.amountTotal, 18)} MCT
                    </p>
                    <p>
                      <strong>Released Tokens:</strong>{" "}
                      {ethers.utils.formatUnits(schedule.amountReleased, 18)}{" "}
                      MCT
                    </p>
                    <p>
                      <strong>Claimable Tokens:</strong>{" "}
                      {ethers.utils.formatUnits(schedule.releasable, 18)} MCT
                    </p>
                    <p>
                      <strong>Status:</strong> {getVestingStatus(schedule)}
                    </p>
                    <p>
                      <strong>Cliff End:</strong>{" "}
                      {formatDate(
                        schedule.start.toNumber() + schedule.cliff.toNumber()
                      )}
                    </p>
                    <p>
                      <strong>Vesting End:</strong>{" "}
                      {formatDate(
                        schedule.start.toNumber() + schedule.duration.toNumber()
                      )}
                    </p>
                    <button
                      onClick={() =>
                        claimTokens(schedule.id, schedule.releasable)
                      }
                      className="btn btn-success"
                      disabled={
                        isClaiming || // Only check isClaiming here
                        loading || // Add loading state check
                        schedule.releasable.eq(0) ||
                        getVestingStatus(schedule).startsWith("Cliff Period")
                      }
                    >
                      {isClaiming ? "Claiming..." : "Claim Tokens"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null
      ) : (
        <p className="text-center">
          Please connect your wallet to view your vesting schedules.
        </p>
      )}
      {active && message && (
        <div className="alert alert-info mt-5">{message}</div>
      )}
    </div>
  );
}
