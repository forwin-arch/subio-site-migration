export function getSelectedPayPalPackage(packages, selectedPackageId) {
  if (!Array.isArray(packages) || typeof selectedPackageId !== "string" || !selectedPackageId) return null;
  return packages.find((product) => product?.id === selectedPackageId) || null;
}