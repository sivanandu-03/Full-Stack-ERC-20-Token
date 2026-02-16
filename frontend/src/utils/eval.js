window.__EVAL__ = {
  connectWallet: async () => {
    const [addr] = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    return addr;
  },

  requestTokens: async () => {
    const f = await faucet();
    const tx = await f.requestTokens();
    await tx.wait();
    return tx.hash;
  },

  getBalance: async (address) => {
    const t = await token();
    return (await t.balanceOf(address)).toString();
  },

  canClaim: async (address) => {
    const f = await faucet();
    return await f.canClaim(address);
  },

  getRemainingAllowance: async (address) => {
    const f = await faucet();
    return (await f.remainingAllowance(address)).toString();
  },

  getContractAddresses: async () => ({
    token: import.meta.env.VITE_TOKEN_ADDRESS,
    faucet: import.meta.env.VITE_FAUCET_ADDRESS,
  }),
};
