import Image from "next/image";

export function BrandWordmark({
  className,
  decorative = false,
}: {
  className: string;
  decorative?: boolean;
}) {
  return (
    <Image
      src="/brand/ole-sikkim.svg"
      alt={decorative ? "" : "OLE SIKKIM"}
      width={2025}
      height={300}
      className={className}
    />
  );
}
