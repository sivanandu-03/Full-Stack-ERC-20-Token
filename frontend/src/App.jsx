import { useEffect, useState } from "react";
import { faucet, token } from "./utils/contracts";

function App() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("0");
  const [canClaim, setCanClaim] = useState(false);
  const [allowance, setAllowance] = useState("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const connectWallet = async () => {
    const [addr] = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAddress(addr);
    await refresh(addr);
  };

  const refresh = async (addr) => {
    const t = await token();
    const f = await faucet();

    setBalance((await t.balanceOf(addr)).toString());
    setCanClaim(await f.canClaim(addr));
    setAllowance((await f.remainingAllowance(addr)).toString());
  };

  const requestTokens = async () => {
    try {
      setLoading(true);
      setError("");
      const f = await faucet();
      const tx = await f.requestTokens();
      await tx.wait();
      await refresh(address);
    } catch (e) {
      setError(e.reason || "Transaction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      {!address ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p><b>Address:</b> {address}</p>
          <p><b>Balance:</b> {balance}</p>
          <p><b>Remaining Allowance:</b> {allowance}</p>

          <button disabled={!canClaim || loading} onClick={requestTokens}>
            {loading ? "Claiming..." : "Request Tokens"}
          </button>

          {!canClaim && <p>Cooldown active or limit reached</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
        </>
      )}
    </div>
  );
}

export default App;
