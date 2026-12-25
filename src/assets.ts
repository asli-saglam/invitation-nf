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

const PRELOAD_TIMEOUT_MS = 8000;

export function loadAsset(file: string) {
  return new Promise<boolean>((resolve) => {
    const image = new Image();
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      image.onload = null;
      image.onerror = null;
      resolve(ok);
    };
    image.onload = () => finish(true);
    image.onerror = () => finish(false);
    image.src = assetUrl(file);
    if (image.complete) finish(image.naturalWidth > 0);
  });
}

export async function preloadAssets() {
  const files = requiredAssets();
  const loaded = Promise.all(files.map((file) => loadAsset(file))).then((results) =>
    files.filter((_, index) => !results[index]),
  );
  const timedOut = new Promise<string[]>((resolve) => {
    window.setTimeout(() => resolve([]), PRELOAD_TIMEOUT_MS);
  });
  return Promise.race([loaded, timedOut]);
}
