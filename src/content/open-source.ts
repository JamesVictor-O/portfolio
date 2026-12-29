/**
 * Open source work shown on the home page, under Selected work.
 *
 * Counts come from GitHub search (merged pull requests by JamesVictor-O,
 * leaving out his own repos), checked in December 2026. They are written as
 * "more than", so they stay true as the numbers grow.
 */

export type Contribution = {
  name: string;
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
    "Before I built my own products, I learned by building on other people's. I have had more than 500 pull requests merged across more than 170 open source projects, most of them on Stellar and Starknet.",
    // TODO: add the dates of the OnlyDust internship once confirmed.
    "That work led to a three-month internship at OnlyDust, contributing to products on Starknet.",
  ],
  contributions: [
    {
      name: "Offer Hub",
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
      ecosystem: "Stellar",
      about:
        "Tokenized real estate on Stellar, where investors hold property tokens in their own wallets and share in the income.",
      work: "The user profile, explore page, notification settings, landing page hero and form validation.",
      pullRequests:
        "https://github.com/akkuea/akkuea/pulls?q=is%3Apr+author%3AJamesVictor-O+is%3Amerged",
      repo: "https://github.com/akkuea/akkuea",
    },
    {
      name: "GrantFox",
      ecosystem: "Stellar",
      about:
        "A payouts platform that uses smart escrows to release funding milestone by milestone. I joined in its early stage.",
      work: "The privacy policy page and an AI chatbot built on the Eliza framework.",
      pullRequests:
        "https://github.com/GrantChain/GrantFox/pulls?q=is%3Apr+author%3AJamesVictor-O+is%3Amerged",
      repo: "https://github.com/GrantChain/GrantFox",
    },
  ] satisfies Contribution[],
  starknet:
    "On Starknet I contributed to StarkId, StarkBid, Aqua Stark and starknet.quest, among others.",
  allPullRequests:
    "https://github.com/search?q=author%3AJamesVictor-O+is%3Apr+is%3Amerged&type=pullrequests",
};
