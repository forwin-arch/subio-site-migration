export function getSelectedPayPalPackage(packages, selectedPackageId) {
  if (!Array.isArray(packages) || typeof selectedPackageId !== "string" || !selectedPackageId) return null;
  return packages.find((product) => product?.id === selectedPackageId) || null;
}

export function getPayPalPackageSummary(product, priceLabel, english = false) {
  const baseCoins = Number.isSafeInteger(product?.coins) && product.coins > 0 ? product.coins : 0;
  const bonusCoins = Number.isSafeInteger(product?.bonusCoins) && product.bonusCoins > 0 ? product.bonusCoins : 0;
  const totalCoins = baseCoins + bonusCoins;
  if (!Number.isSafeInteger(totalCoins)) return "";
  if (bonusCoins === 0) return english ? `${totalCoins} coins · ${priceLabel}` : `${totalCoins} 코인 · ${priceLabel}`;
  return english
    ? `${totalCoins} coins · ${priceLabel} (Opening special 50% off: ${baseCoins} base + ${bonusCoins} bonus)`
    : `${totalCoins} 코인 · ${priceLabel} (오픈기념 반값 할인: 기본 ${baseCoins} + 할인 지급 ${bonusCoins})`;
}