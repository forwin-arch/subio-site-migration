export function getSelectedPayPalPackage(packages, selectedPackageId) {
  if (!Array.isArray(packages) || typeof selectedPackageId !== "string" || !selectedPackageId) return null;
  return packages.find((product) => product?.id === selectedPackageId) || null;
}

export function getPayPalPackageSummary(product, priceLabel, english = false) {
  const baseCoins = Number.isSafeInteger(product?.coins) && product.coins > 0 ? product.coins : 0;
  const bonusCoins = Number.isSafeInteger(product?.bonusCoins) && product.bonusCoins > 0 ? product.bonusCoins : 0;
  const totalCoins = baseCoins + bonusCoins;
  if (!Number.isSafeInteger(totalCoins)) return "";
  const formatCoins = (value) => value.toLocaleString(english ? "en-US" : "ko-KR");
  if (bonusCoins === 0) return english ? `${formatCoins(totalCoins)} coins · ${priceLabel}` : `${formatCoins(totalCoins)} 코인 · ${priceLabel}`;
  return english
    ? `${formatCoins(totalCoins)} coins total · ${priceLabel} · ${formatCoins(baseCoins)} base + ${formatCoins(bonusCoins)} opening special bonus`
    : `${formatCoins(totalCoins)} 코인 지급 · ${priceLabel} · 기본 ${formatCoins(baseCoins)} + 오픈기념 ${formatCoins(bonusCoins)} 추가`;
}