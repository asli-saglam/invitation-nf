export type LayerId =
  | "envelopeBack"
  | "card"
  | "frame"
  | "flowerPaper"
  | "heart"
  | "envelopeFront"
  | "seal"
  | "bouquet"
  | "envelopeFull";

export type LayerBox = {
  left: number;
  width: number;
  top: number;
  z: number;
};

export const layout: Record<LayerId, LayerBox> = {
  envelopeBack: { left: 8.6, width: 81.7, top: 26.7, z: 1 },
  card: { left: 41, width: 45.6, top: 11.8, z: 2 },
  frame: { left: 12.7, width: 37, top: 14.8, z: 3 },
  flowerPaper: { left: 6.8, width: 18, top: 20.8, z: 4 },
  heart: { left: 30, width: 38.5, top: 41.1, z: 5 },
  envelopeFront: { left: 8.6, width: 81.7, top: 41.4, z: 6 },
  seal: { left: 44, width: 11, top: 63.9, z: 7 },
  bouquet: { left: 69.5, width: 27.2, top: 32, z: 8 },
  envelopeFull: { left: 0, width: 100, top: 0, z: 1 },
};

export const assetFiles = {
  introBg: "intro-bg.webp",
  seal: "seal.webp",
  envelopeBack: "envelope-back.webp",
  envelopeFront: "envelope-front.webp",
  envelopeFull: "envelope-full.webp",
  card: "card.webp",
  frame: "frame.webp",
  photo: "photo.webp",
  flowerPaper: "flower-paper.webp",
  heart: "heart.webp",
  bouquet: "bouquet.webp",
  footerBg: "footer-bg.webp",
} as const;

