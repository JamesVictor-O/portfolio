/**
 * Education shown on the home page, after Open source.
 *
 * Sources: James's own account, his GitHub, the Arc 101 certificate, and
 * press coverage of Blockfuse Labs Cohort II (started 6 January 2025, a
 * 20-week programme).
 */

export type Education = {
  /** Where James studied. */
  school: string;
  /** What kind of programme it was, shown in small capitals. */
  kind: string;
  /** What James earned or took part in. */
  title: string;
  /** When, as plain text. Leave out if unknown. */
  when?: string;
  /** A square logo in /public/education. Leave out until there is one. */
  logo?: string;
  /** What the programme is, in one sentence. */
  about?: string;
  /** What James did there. */
  work?: string;
  links: { label: string; href: string }[];
};

export const education: Education[] = [
  {
    school: "Usmanu Danfodiyo University, Sokoto",
    kind: "Degree",
    title: "BSc Statistics",
    // TODO: add the years of study and the university's logo.
    links: [],
  },
  {
    school: "Blockfuse Labs",
    logo: "/education/blockfuse.png",
    kind: "Bootcamp and internship",
    title: "Blockchain engineering, Cohort II",
    when: "2025",
    about:
      "A free blockchain developer programme in Jos, Nigeria, teaching smart contracts and decentralised apps through classes, mentorship and real projects.",
    work: "Straight after the cohort I joined Blockfuse Labs as an intern engineer. I built their student management app, including wallet sign-in, and the utility purchase and transaction PIN features in Tokkenly.",
    links: [
      {
        label: "My merged pull requests",
        href: "https://github.com/search?q=org%3Ablockfuselabs+author%3AJamesVictor-O+is%3Apr+is%3Amerged&type=pullrequests",
      },
    ],
  },
  {
    school: "Atrium Academy",
    logo: "/education/atrium.png",
    kind: "Incubator",
    title: "Uniswap Hook Incubator, UHI10",
    when: "2026",
    about:
      "A free, intensive programme funded by the Uniswap Foundation, where developers learn to build and ship hooks for Uniswap v4.",
    work: "I graduated from the tenth cohort. For its Hookathon, in the Sustainable Liquidity & MEV Protection track, I built a hook for prediction markets that uses the rule that one YES and one NO share always make one unit of collateral to add liquidity and limit price impact.",
    links: [
      {
        label: "The Hookathon hook",
        href: "https://github.com/JamesVictor-O/Complete-Set-Internalization-Hook",
      },
    ],
  },
  {
    school: "Arc and Encode Club",
    logo: "/education/circle.png",
    kind: "Bootcamp",
    title: "Arc 101 Bootcamp",
    when: "4 October – 12 November 2026",
    about:
      "Circle's 12-part video series on Arc, covering wallets, stablecoin payments, crosschain USDC and StableFX.",
    work: "I also built Jupa on Arc: a checkout where the merchant is paid in USDC on Arc, whichever chain the customer's USDC started on.",
    links: [
      {
        label: "Certificate of participation",
        href: "/education/arc-101-certificate.png",
      },
      { label: "Jupa", href: "https://jupa-z9gc.vercel.app" },
    ],
  },
];
