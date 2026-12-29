/**
 * Open source work shown on the home page, under Selected work.
 *
 * Counts come from GitHub search (merged pull requests by JamesVictor-O,
 * leaving out his own repos), checked in December 2026. They are written as
 * "more than", so they stay true as the numbers grow.
 */

/** Logos in /public/open-source, from each organisation's GitHub avatar. */
export const orgs = {
  stellar: {
    name: "Stellar",
    logo: "/open-source/stellar.png",
    href: "https://stellar.org",
  },
  starknet: {
    name: "Starknet",
    logo: "/open-source/starknet.png",
    href: "https://www.starknet.io",
  },
  onlydust: {
    name: "OnlyDust",
    logo: "/open-source/onlydust.jpg",
    href: "https://onlydust.com",
  },
  starkbid: {
    name: "StarkBid",
    logo: "/open-source/starkbid.png",
    href: "https://starkbid.com",
  },
  aquaStark: {
    name: "Aqua Stark",
    logo: "/open-source/aqua-stark.png",
    href: "https://github.com/AquaStark/Aqua-Stark",
  },
  starknetQuest: {
    name: "starknet.quest",
    logo: "/open-source/starknet-quest.svg",
    href: "https://starknet.quest",
  },
};

/**
 * Running text with inline logos: a plain string is text, { strong } is
 * emphasised text and { org } is a logo pill.
 */
export type RichText = (
  string | { strong: string } | { org: keyof typeof orgs }
)[];

export type Contribution = {
  name: string;
  /** A square logo in /public/open-source. */
  logo: string;
  ecosystem: string;
  /** What the project is, in one sentence. */
  about: string;
  /** What James built there. */
  work: string;
  /** Pull requests James had merged into the project. */
  pullRequests: string;
  repo: string;
};

export const openSource = {
  intro: [
    [
      "Before I built my own products, I learned by building on other people's. I have had ",
      { strong: "more than 500 pull requests merged" },
      " across ",
      { strong: "more than 170 open source projects" },
      ", most of them on ",
      { org: "stellar" },
      " and ",
      { org: "starknet" },
      ".",
    ],
    // TODO: add the dates of the OnlyDust internship once confirmed.
    [
      "That work led to a ",
      { strong: "three-month internship" },
      " at ",
      { org: "onlydust" },
      ", contributing to products on ",
      { org: "stellar" },
      ".",
    ],
  ] satisfies RichText[],
  contributions: [
    {
      name: "Offer Hub",
      logo: "/open-source/offer-hub.jpg",
      ecosystem: "Stellar",
      about:
        "A freelance marketplace where a client's payment is held in escrow until the work is delivered. It was awarded $74K by the Stellar Community Fund.",
      work: "Financial and wallet dashboards, a wallet endpoint, database migrations, a changelog page and protection against duplicate sign-ups.",
      pullRequests:
        "https://github.com/OFFER-HUB/offer-hub-monorepo/pulls?q=is%3Apr+author%3AJamesVictor-O+is%3Amerged",
      repo: "https://github.com/OFFER-HUB/offer-hub-monorepo",
    },
    {
      name: "Akkuea",
      logo: "/open-source/akkuea.png",
      ecosystem: "Stellar",
      about:
        "Tokenized real estate on Stellar, where investors hold property tokens in their own wallets and share in the income.",
      work: "The user profile, explore page, notification settings, landing page hero and form validation.",
      pullRequests:
        "https://github.com/akkuea/akkuea/pulls?q=is%3Apr+author%3AJamesVictor-O+is%3Amerged",
      repo: "https://github.com/akkuea/akkuea",
    },
    {
      name: "Boundless",
      logo: "/open-source/boundless.jpg",
      ecosystem: "Stellar",
      about:
        "Crowdfunding and grants on Stellar, where backers' money is held in escrow and released as each project milestone is met.",
      work: "The community review a project passes before it can raise money, a real-time notifications page, a project discovery view, and 32 tests for the fee and payout maths in the escrow contract.",
      pullRequests:
        "https://github.com/search?q=org%3Aboundlessfi+author%3AJamesVictor-O+is%3Apr+is%3Amerged&type=pullrequests",
      repo: "https://github.com/boundlessfi/boundless",
    },
    {
      name: "GrantFox",
      logo: "/open-source/grantfox.png",
      ecosystem: "Stellar",
      about:
        "A payouts platform that uses smart escrows to release funding milestone by milestone. I joined in its early stage.",
      work: "The privacy policy page and an AI chatbot built on the Eliza framework.",
      pullRequests:
        "https://github.com/GrantChain/GrantFox/pulls?q=is%3Apr+author%3AJamesVictor-O+is%3Amerged",
      repo: "https://github.com/GrantChain/GrantFox",
    },
  ] satisfies Contribution[],
  // StarkId has no logo of its own, so it stays as plain text.
  starknet: [
    "On Starknet I contributed to StarkId, ",
    { org: "starkbid" },
    ", ",
    { org: "aquaStark" },
    " and ",
    { org: "starknetQuest" },
    ", among others.",
  ] satisfies RichText,
  allPullRequests:
    "https://github.com/search?q=author%3AJamesVictor-O+is%3Apr+is%3Amerged&type=pullrequests",
};
