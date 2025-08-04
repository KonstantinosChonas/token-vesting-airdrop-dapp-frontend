import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavigationComponent.js";
import Home from "./components/page_contents/Home.js";
import MyTokens from "./components/page_contents/MyTokens.js";
import Vesting from "./components/page_contents/Vesting.js";
import Airdrop from "./components/page_contents/Airdrop.js";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <Router>
      <div className="app-container">
        <NavBar />
        <Routes>
          <Route
            path="/"
            element={
              <ErrorBoundary>
                <Home />
              </ErrorBoundary>
            }
          />
          <Route
            path="/my-tokens"
            element={
              <ErrorBoundary>
                <MyTokens />
              </ErrorBoundary>
            }
          />
          <Route
            path="/vesting"
            element={
              <ErrorBoundary>
                <Vesting />
              </ErrorBoundary>
            }
          />
          <Route
            path="/airdrop"
            element={
              <ErrorBoundary>
                <Airdrop />
              </ErrorBoundary>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
