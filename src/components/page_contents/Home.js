export default function HomeContent() {
  return (
    <div className="container text-center " style={{ height: "75vh" }}>
      <div className="row h-100">
        <div className="col">
          <div className="text-center pb-5 mt-5 ">
            <h1 className="display-3">Welcome to My Cool Token!</h1>
          </div>
          <div className="row">
            <div className="display-5 mt-4">Claim Airdrop</div>
            <div className="display-7 mt-1">
              Get your MCT tokens if eligible.
            </div>
            <div className="display-5 mt-5">Manage Vesting</div>
            <div className="display-7 mt-1">
              Track and Claim your vested tokens.
            </div>
            <div className="display-5 mt-5">Manage your Tokens</div>
            <div className="display-7 mt-2">Send MCT to others easily.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
