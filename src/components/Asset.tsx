import { assetUrl } from "../assets";

type AssetProps = {
  file: string;
  alt: string;
  className?: string;
  fetchPriority?: "high" | "low" | "auto";
};

export function Asset({ file, alt, className, fetchPriority }: AssetProps) {
  return (
    <img
      src={assetUrl(file)}
      alt={alt}
      className={className}
      draggable={false}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
}
