// Talk — deployment config.
// deploy.html and the "Deployment settings" panel override these via localStorage.
window.TALK_CONFIG = {
  chain: {
    id: 99901,
    name: "Elysium",
    rpc: "https://rpc.elysium.kinetiq.xyz",
    explorer: "https://elysium.kinetiq.xyz/explorer",
    nativeSymbol: "HYPE"
  },

  // Deployment addresses (empty until you deploy).
  token: "",      // $TALK (ERC-20)
  inbox: "",
  inboxAbi: 2,   // 1 = deployed send(address,bytes) · 2 = send(address,uint256,bytes) with maxPrice      // TalkInbox
  curve: "",      // TalkCurve (primary sale) — TALK se lanza en Ascend, sin curva propia
  fromBlock: 0,   // block where TalkInbox was deployed

  symbol: "TALK",
  decimals: 18,

  // Protocol parameters (informational: the real ones live in the contract).
  feeBps: 500,
  ttlHours: 72,

  /* Banner social links. Paste your URLs: empty ones render dimmed and
     unclickable. Optional xHandle to show "@youruser". */
  socials: {
    x: "https://x.com/Talkwhitall",
    xHandle: "@Talkwhitall",
    github: "https://github.com/TalkCrypto/Talk",
    discord: "",
    site: "",
    label: "web"
  }
};
