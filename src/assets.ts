import { config } from "./config";
import { assetFiles } from "./layout";

export const layeredAssets = [
  assetFiles.introBg,
  assetFiles.seal,
  assetFiles.envelopeBack,
  assetFiles.envelopeFront,
  assetFiles.card,
  assetFiles.frame,
  assetFiles.photo,
  assetFiles.flowerPaper,
  assetFiles.heart,
  assetFiles.bouquet,
  assetFiles.footerBg,
] as const;

export const flatAssets = [
  assetFiles.introBg,
  assetFiles.seal,
  assetFiles.envelopeFull,
  assetFiles.footerBg,
] as const;

export function requiredAssets() {
  return config.useLayers ? layeredAssets : flatAssets;
}

export function assetUrl(file: string) {
  return `/assets/${file}`;
}

export async function decodeAsset(file: string) {
  const image = new Image();
  image.src = assetUrl(file);
  try {
    await image.decode();
    return true;
  } catch {
    return false;
  }
}

export async function preloadAssets() {
  const files = requiredAssets();
  const results = await Promise.all(files.map((file) => decodeAsset(file)));
  return files.filter((_, index) => !results[index]);
}
