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
    <span className="inline-flex h-[1.75em] items-center rounded-full border border-line bg-surface/70 px-[0.6em] align-middle shadow-[0_1px_0_rgb(25_24_20/0.04)]">
      <Image
        src={`/product-logos/${product}/${product}-logo-light.svg`}
        alt={name}
        width={width}
        height={height}
        unoptimized
        className="h-[1.05em] w-auto dark:hidden"
      />
      <Image
        src={`/product-logos/${product}/${product}-logo-dark.svg`}
        alt={name}
        width={width}
        height={height}
        unoptimized
        className="hidden h-[1.05em] w-auto dark:block"
      />
    </span>
  );

  if (!href) return pill;

  return (
    <Link href={href} className={pillLinkClass}>
      {pill}
    </Link>
  );
}

const pillLinkClass =
  "inline-block rounded-full align-middle transition-transform duration-200 hover:-translate-y-0.5 [&>span]:transition-colors hover:[&>span]:border-muted";

type LogoPillProps = {
  name: string;
  /** A square logo, shown as a small circle before the name. */
  logo: string;
  /** An outside link, opened in a new tab. */
  href?: string;
};

/** Another organisation's square logo and name, set inline in running text. */
export function LogoPill({ name, logo, href }: LogoPillProps) {
  const pill = (
    <span className="inline-flex h-[1.75em] items-center gap-[0.4em] rounded-full border border-line bg-surface/70 pr-[0.65em] pl-[0.25em] align-middle text-ink shadow-[0_1px_0_rgb(25_24_20/0.04)]">
      <Image
        src={logo}
        alt=""
        width={48}
        height={48}
        unoptimized
        className="size-[1.25em] rounded-full"
      />
      <span className="leading-none">{name}</span>
    </span>
  );

  if (!href) return pill;

  return (
    <a href={href} target="_blank" rel="noreferrer" className={pillLinkClass}>
      {pill}
    </a>
  );
}
