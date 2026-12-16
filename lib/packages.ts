import { formatMoney } from "./services";

export type PackageItem = {
  label: string;
  price: number;
  /** The form option this item is when it is sold on its own, if any. */
  key?: string;
};

export type PackageAddOn = {
  id: string;
  label: string;
  /** null means a custom quote. */
  price: number | null;
  /** A per-unit note, such as "per page". */
  unit?: string;
};

export type Bundle = {
  slug: string;
  name: string;
  who: string;
  price: number;
  contents: PackageItem[];
  addOns: PackageAddOn[];
  /**
   * The form options whose selection makes this package a match. Null when the
   * package includes work that is not sold as a standalone option.
   */
  matchKeys: string[] | null;
};

// The six fixed-price bundles are retired. Keep the quote engine compatible
// with individual services without matching a bundle or selling old add-ons.
export const PACKAGES: Bundle[] = [];

export function findPackage(slug: string) {
  return PACKAGES.find((item) => item.slug === slug);
}

export function packageTotal(bundle: Bundle) {
  return bundle.contents.reduce((sum, item) => sum + item.price, 0);
}

export function packageSaving(bundle: Bundle) {
  return packageTotal(bundle) - bundle.price;
}

export function packageKey(slug: string) {
  return `package:${slug}`;
}

export function formatAddOnPrice(addOn: PackageAddOn) {
  if (addOn.price === null) return "Custom quote";
  return `${formatMoney(addOn.price)}${addOn.unit ? ` ${addOn.unit}` : ""}`;
}

export function addOnKey(packageSlug: string, addOnId: string) {
  return `addon:${packageSlug}:${addOnId}`;
}

export const ADDON_OPTIONS = PACKAGES.flatMap((bundle) =>
  bundle.addOns.map((addOn) => ({
    key: addOnKey(bundle.slug, addOn.id),
    packageSlug: bundle.slug,
    packageName: bundle.name,
    addOn,
  })),
);

export function findAddOn(key: string) {
  return ADDON_OPTIONS.find((option) => option.key === key);
}
