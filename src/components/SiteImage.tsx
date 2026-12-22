import { withBasePath } from "@/lib/base-path";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
};

export function SiteImage({
  src,
  alt,
  className,
  priority = false,
  width,
  height,
}: SiteImageProps) {
  return (
    // Local static assets must use withBasePath so GitHub Pages resolves them under the project path.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(src)}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
