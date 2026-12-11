// Teks ada di src/locales/en.json & id.json pada kunci products.creditCover.healthCheck.<index>.
// Field teks (title, description) diisi useLocalizedList di komponen.
export const ccHealthCheck = [
  {
    icon: new URL("@/assets/icons/credit-cover/risk.svg", import.meta.url).href,
  },
  {
    icon: new URL("@/assets/icons/credit-cover/speed.svg", import.meta.url)
      .href,
  },
  {
    icon: new URL("@/assets/icons/credit-cover/compliance.svg", import.meta.url)
      .href,
  },
  {
    icon: new URL("@/assets/icons/credit-cover/accuracy.svg", import.meta.url)
      .href,
  },
  {
    icon: new URL(
      "@/assets/icons/credit-cover/integration.svg",
      import.meta.url,
    ).href,
  },
  {
    icon: new URL("@/assets/icons/credit-cover/scale.svg", import.meta.url)
      .href,
  },
];
