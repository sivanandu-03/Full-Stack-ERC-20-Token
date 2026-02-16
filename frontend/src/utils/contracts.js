import { ethers } from "ethers";
import tokenAbi from "./Token.json";
import faucetAbi from "./TokenFaucet.json";

export const provider = new ethers.BrowserProvider(window.ethereum);

export const getSigner = async () => provider.getSigner();

export const token = async () =>
  new ethers.Contract(
    import.meta.env.VITE_TOKEN_ADDRESS,
    tokenAbi,
    await getSigner()
  );

export const faucet = async () =>
  new ethers.Contract(
    import.meta.env.VITE_FAUCET_ADDRESS,
    faucetAbi,
    await getSigner()
  );
