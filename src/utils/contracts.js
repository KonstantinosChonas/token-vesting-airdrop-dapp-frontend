import { ethers } from "ethers";
import MyTokenABI from "../contracts/MyTokenABI.json";
import TokenAirdropABI from "../contracts/TokenAirdropABI.json";
import TokenVestingABI from "../contracts/TokenVestingABI.json";

// Replace with your deployed contract addresses
export const MY_TOKEN_ADDRESS = "0x5C4Ce5240D563f76cA2af86dff446eb888897Ad5";
export const AIRDROP_ADDRESS = "0xE6C8d1770846FB0cDCCDD84d6163F663C3f56285";
export const VESTING_ADDRESS = "0x0B549f2c07Bccd36E2CD82bdCEF35ac2694DEFF9";

export function getMyTokenContract(provider) {
  return new ethers.Contract(MY_TOKEN_ADDRESS, MyTokenABI, provider);
}

export function getAirdropContract(provider) {
  return new ethers.Contract(AIRDROP_ADDRESS, TokenAirdropABI, provider);
}

export function getVestingContract(provider) {
  return new ethers.Contract(VESTING_ADDRESS, TokenVestingABI, provider);
}
