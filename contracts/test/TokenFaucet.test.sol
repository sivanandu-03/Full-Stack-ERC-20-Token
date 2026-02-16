const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token Faucet", function () {
  let token, faucet;
  let owner, user;

  const FAUCET_AMOUNT = ethers.parseEther("100");
  const DAY = 24 * 60 * 60;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    const Faucet = await ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(ethers.ZeroAddress);
    await faucet.waitForDeployment();

    const Token = await ethers.getContractFactory("FaucetToken");
    token = await Token.deploy(await faucet.getAddress());
    await token.waitForDeployment();
  });

  it("allows first-time claim", async function () {
    await faucet.connect(user).requestTokens();
    const balance = await token.balanceOf(user.address);
    expect(balance).to.equal(FAUCET_AMOUNT);
  });

  it("reverts during cooldown", async function () {
    await faucet.connect(user).requestTokens();
    await expect(
      faucet.connect(user).requestTokens()
    ).to.be.revertedWith("Cooldown not finished");
  });

  it("allows claim after 24 hours", async function () {
    await faucet.connect(user).requestTokens();

    await ethers.provider.send("evm_increaseTime", [DAY]);
    await ethers.provider.send("evm_mine");

    await faucet.connect(user).requestTokens();
    const balance = await token.balanceOf(user.address);
    expect(balance).to.equal(FAUCET_AMOUNT * 2n);
  });

  it("blocks claim when paused", async function () {
    await faucet.setPaused(true);
    await expect(
      faucet.connect(user).requestTokens()
    ).to.be.revertedWith("Faucet is paused");
  });

  it("only admin can pause", async function () {
    await expect(
      faucet.connect(user).setPaused(true)
    ).to.be.revertedWith("Only admin");
  });
});
