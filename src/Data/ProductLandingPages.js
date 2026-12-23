export const productLandingPages = {
  creditCover: "https://lp-scc.seleris.ai",
  assure: "https://lp-assure.seleris.ai",
  shield: "https://lp-shield.seleris.ai",
  selerisCredit: "https://lp-seleris-credit.seleris.ai",
};

export const isLightProductUrl = (url) =>
  url.startsWith("/product") ||
  Object.values(productLandingPages).some((page) => url.startsWith(page));
