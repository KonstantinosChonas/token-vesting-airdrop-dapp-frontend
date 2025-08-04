import React from "react";
import "./components.css";
import { NavLink } from "react-router-dom";
import WalletConnectButton from "./WalletConnectButton.js";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand navbar-container border border ">
      <div className="container-fluid ">
        <div className="navbar-brand" href="#">
          MCT
        </div>
        <div className=" navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav  justify-content-center me-auto mb-2 mb-lg-0">
            <li className="nav-item px-3">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item px-3">
              <NavLink className="nav-link" to="/my-tokens">
                My Tokens
              </NavLink>
            </li>
            <li className="nav-item px-3">
              <NavLink className="nav-link" to="/vesting">
                Vesting
              </NavLink>
            </li>
            <li className="nav-item px-3">
              <NavLink className="nav-link" to="/airdrop">
                Airdrop
              </NavLink>
            </li>
          </ul>
          <WalletConnectButton />
        </div>
      </div>
    </nav>
  );
}
