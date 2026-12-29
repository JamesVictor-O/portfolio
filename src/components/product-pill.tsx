import Image from "next/image";
import Link from "next/link";

/** Logos in /public/product-logos, light versions for the paper background. */
const products = {
  morva: { name: "Morva", width: 388, height: 100 },
  pact: { name: "Pact", width: 827, height: 251 },
  lumora: { name: "Lumora", width: 428, height: 103 },
  alonq: { name: "ALONQ", width: 360, height: 110 },
};

type Props = {
  product: keyof typeof products;
  /** Link to a case study. Leave out for products without one. */
  href?: string;
};

/** A product's logo set inline in running text, inside a pill. */
export function ProductPill({ product, href }: Props) {
  const { name, width, height } = products[product];

  const pill = (
    <span className="inline-flex h-[1.75em] items-center rounded-full border border-line bg-white/70 px-[0.6em] align-middle shadow-[0_1px_0_rgb(25_24_20/0.04)]">
      <Image
        src={`/product-logos/${product}/${product}-logo-light.svg`}
        alt={name}
        width={width}
        height={height}
        unoptimized
        className="h-[1.05em] w-auto"
      />
    </span>
  );

  if (!href) return pill;

  return (
    <Link
      href={href}
      className="inline-block rounded-full align-middle transition-transform duration-200 hover:-translate-y-0.5 [&>span]:transition-colors hover:[&>span]:border-muted"
    >
      {pill}
    </Link>
  );
}
