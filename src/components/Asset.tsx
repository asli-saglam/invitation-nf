import { assetUrl } from "../assets";

type AssetProps = {
  file: string;
  alt: string;
  className?: string;
};

export function Asset({ file, alt, className }: AssetProps) {
  return (
    <img
      src={assetUrl(file)}
      alt={alt}
      className={className}
      draggable={false}
    />
  );
}
