export type Project = {
  /** Used in the URL: /work/<slug> */
  slug: string;
  name: string;
  /** One line. Shown on the home page and in search results. */
  summary: string;
  year: number;
  role: string;
  /** Teammates and what they did. Leave out for solo work. */
  team?: string;
  stack: string[];
  /** Award, status or number that proves the work. */
  proof?: string;
  /** Flat background colour behind the screenshot. */
  color: string;
  /** Screenshot in /public/work. The flat colour shows until you add one. */
  image?: { src: string; alt: string; width: number; height: number };
  /**
   * Launch video. Plays on the home page card. On the case study page it is
   * the fallback when there is no `youtube` demo.
   */
  video?: FileVideo;
  /** YouTube demo. Shown on the case study page when there is one. */
  youtube?: YouTubeVideo;
  /** Logo mark centred on the flat colour when there is no `image`. */
  mark?: { src: string; alt: string; width: number; height: number };
  /** The product's square mark, shown beside its name. */
  logo?: string;
  /** The mark for dark mode, if it differs. */
  logoDark?: string;
  links: { label: string; href: string }[];
  /** Case study body. One entry per heading. */
  sections: Section[];
};

/** A video on YouTube. Loads the player when the visitor presses play. */
export type YouTubeVideo = { youtubeId: string; title: string; start?: number };

/** A video file in /public. Plays muted on a loop while on screen, unless motion is reduced. */
export type FileVideo = {
  src: string;
  /** A smaller copy (854px wide) for phones. */
  mobileSrc?: string;
  /** Still image shown before playing, and on the home page. */
  poster?: string;
  /** Accessible name for the video. */
  label: string;
};

export type Section = {
  heading: string;
  body: string[];
  /** Short points shown after `body`. */
  list?: { title: string; text: string }[];
  /** Paragraphs shown after `list`. */
  closing?: string[];
  /** Shown after the text, full width. Links to the full-size file. */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
};

/** Home page order follows this array. */
export const projects: Project[] = [
  {
    slug: "morva",
    logo: "/product-logos/morva/morva-mark-light.svg",
    logoDark: "/product-logos/morva/morva-mark-dark.svg",
    name: "Morva",
    summary:
      "A checkout that lets a business get paid in the token it wants, whatever the customer is holding.",
    year: 2026,
    role: "Product, design and engineering",
    stack: [
      "TypeScript",
      "Next.js",
      "Particle Network",
      "Magic",
      "Arbitrum",
      "Postgres",
    ],
    proof: "2nd place, UXmaxx Hackathon",
    color: "#D9532C",
    video: {
      src: "/morva-demo-web.mp4",
      mobileSrc: "/morva-demo-mobile.mp4",
      poster: "/morva-demo-poster.jpg",
      label: "Morva launch video, no sound",
    },
    youtube: { youtubeId: "LiwZkbWRVKc", title: "Morva SDK demo", start: 4 },
    // TODO: add public/work/morva/cover.png as `image`, with its real size.
    // TODO: add public/work/morva/mark.svg as `mark`, shown until there is a cover.
    links: [
      { label: "Live site", href: "https://morva-frontend-zeta.vercel.app" },
      { label: "GitHub", href: "https://github.com/JamesVictor-O/Morva" },
      { label: "npm", href: "https://www.npmjs.com/package/@morva/sdk" },
    ],
    sections: [
      {
        heading: "The opportunity",
        body: [
          "UXmaxx was an online hackathon run by Encode Club with Particle Network, Arbitrum, Magic, ZeroDev and Openfort. The brief was direct: crypto already has the infrastructure, so make it disappear. No thinking about chains, no accounting for gas, no seed phrases.",
          "I entered the Universal Accounts track. It had three requirements:",
        ],
        list: [
          {
            title: "One account",
            text: "Use Particle's Universal Accounts in EIP-7702 mode, so a person's existing wallet works across chains.",
          },
          {
            title: "Real movement",
            text: "Move value across chains at least once.",
          },
          {
            title: "A working product",
            text: "A demo people could use, deployed or run locally.",
          },
        ],
      },
      {
        heading: "The problem",
        body: [
          "A customer's crypto is rarely in one place. There might be some USDC on Base, a little ETH on Arbitrum and something else on a third network. The shop accepts one token on one network.",
          "So the customer is asked to find a bridge, pay fees twice, switch networks, wait, then come back and try again. They had the money and wanted to spend it. The checkout got in the way.",
        ],
      },
      {
        heading: "From problem to solution",
        body: [
          "I treated it as a checkout problem, not a wallet problem. Each step the customer had to take became something Morva should handle.",
        ],
        list: [
          {
            title: "Sign in with an email",
            text: "The payment needed a type of signature that common browser wallets could not give an app. Magic could, and it also meant no extension and no seed phrase.",
          },
          {
            title: "Pay from one balance",
            text: "Morva reads what the customer holds across networks and finds the money wherever it is. The customer approves one payment.",
          },
          {
            title: "Let the merchant choose",
            text: "Each merchant picks the token and network they want to be paid in. What the customer used does not matter.",
          },
          {
            title: "Prove it in a real shop",
            text: "I built Morva Plaza, a demo market where merchants open a stall, add products and take payments through the same SDK.",
          },
        ],
        closing: [
          "Testing with real money changed the build. The obvious method for sending a payment did not pull funds from other networks, so I replaced it. Payments under $1 failed because they were too small to be worth routing, so Morva had to handle that clearly.",
        ],
      },
      {
        heading: "The result",
        body: [
          "Morva placed 2nd at UXmaxx. I shipped the SDK on npm, a documentation site and a working demo shop.",
        ],
        image: {
          src: "/uxmaxx-hackathon-certification-of-winning.png",
          alt: "Certificate of Achievement from the UXmaxx Hackathon, with Encode Club and Particle Network logos. It certifies that James Victor, with Morva, is a winner in the UXmaxx Hackathon, dated August 2026.",
          width: 1492,
          height: 1054,
          caption: "Winner's certificate, UXmaxx Hackathon, Encode Club",
        },
      },
    ],
  },
  {
    slug: "lumora",
    logo: "/product-logos/lumora/lumora-mark-light.svg",
    logoDark: "/product-logos/lumora/lumora-mark-dark.svg",
    name: "Lumora",
    summary:
      "Shows farmers who is buying, how much and at what price, before they leave the farm.",
    year: 2026,
    role: "Product and frontend",
    team: "Clement Raymond (backend), Jaja Samson (project management)",
    stack: ["Next.js", "Firebase", "Flutterwave"],
    proof: "3rd place, HackJos 2026",
    color: "#C08A2E",
    video: {
      src: "/lumora-demo-web.mp4",
      mobileSrc: "/lumora-demo-mobile.mp4",
      poster: "/lumora-demo-poster.jpg",
      label: "Lumora product demo, no sound",
    },
    links: [
      { label: "Live site", href: "https://lumora-ten-sandy.vercel.app" },
      // TODO: add the GitHub link.
    ],
    sections: [
      {
        heading: "The opportunity",
        body: [
          "HackJos is a hackathon run by nHub in Jos, Nigeria. The 2026 edition asked for digital solutions for Nigeria's agriculture, built over three days.",
          "We entered the Market Access and Value Chains track. The task was to connect farmers to markets and make trade between them work better.",
        ],
      },
      {
        heading: "The problem",
        body: [
          "The idea started with a friend who works at a shawarma restaurant. She told me how they buy chicken. A farmer calls. If someone else called first, the farmer waits for another day. If not, they bring the birds, each one is weighed, and they are paid per kilogram.",
          "It was already a working market, with a fixed price, a daily limit and payment by weight. But it lived in phone calls, so only people with the right number could take part.",
          "I knew the other side of it too. I once wanted to start a turkey farm and stopped at one question: who would I sell to?",
        ],
      },
      {
        heading: "From problem to solution",
        body: [
          "Most marketplaces ask farmers to list what they have and hope a buyer comes. We turned that around. Buyers say what they need first, and farmers fill it.",
        ],
        list: [
          {
            title: "Buyers post the demand",
            text: "A restaurant sets the product, price, quantity and day.",
          },
          {
            title: "Farmers book a slot",
            text: "They know the price and that there is still space before they travel.",
          },
          {
            title: "Weight decides the pay",
            text: "The buyer records the weight on delivery, so the total is not argued over at the gate.",
          },
          {
            title: "Money is held, then released",
            text: "The buyer's payment is held for the order, and a one-time code releases it after delivery.",
          },
        ],
        closing: [
          "We also decided what not to build. Lumora does not run transport or hold stock. Farmers deliver or buyers collect, which kept the product small enough to finish and clear enough to explain.",
        ],
      },
      {
        heading: "The result",
        body: [
          "Lumora placed 3rd at HackJos 2026. I worked on the product idea and built the interface, Clement built the backend, and Jaja kept the project moving.",
        ],
        // TODO: add award.jpg as `image`, with its real size and alt text.
      },
    ],
  },
  {
    slug: "pact",
    logo: "/product-logos/pact/pact-mark-light.svg",
    logoDark: "/product-logos/pact/pact-mark-dark.svg",
    name: "Pact",
    summary:
      "Shows event organisers what has been promised, what has arrived and what is safe to pay.",
    year: 2026,
    role: "Product, design and engineering",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Solidity",
      "Monad",
      "Aurora Intents",
      "Dynamic",
      "Mera",
    ],
    proof: "3rd place, Aurora Intents bounty, Monad Metropolis",
    color: "#DCF2E5",
    youtube: { youtubeId: "_XoTtUpMZP8", title: "Pact demo video" },
    video: {
      src: "/pact-demo-web.mp4",
      mobileSrc: "/pact-demo-mobile.mp4",
      poster: "/pact-demo-poster.jpg",
      label: "Pact launch video, no sound",
    },
    // TODO: add public/work/pact/overview.png as `image`, with its real size.
    links: [
      { label: "Live site", href: "https://pactt.vercel.app" },
      { label: "GitHub", href: "https://github.com/JamesVictor-O/Pact" },
    ],
    sections: [
      {
        heading: "The opportunity",
        body: [
          "Metropolis was a six-week global online hackathon run by Monad. I entered the Consumer Products and Payments track.",
          'I also went for a bounty from Aurora Intents called "Bring Any-Chain Liquidity to Monad". The challenge was to let money come in from other networks without asking people to move it across themselves.',
        ],
      },
      {
        heading: "The problem",
        body: [
          "An event can be fully funded on paper and still miss its venue deposit.",
          "Take a conference with $30,000 promised by sponsors. Only $13,000 has arrived, and $16,500 is due in the next two weeks. The budget looks healthy, but the organiser is $3,500 short.",
          "Spreadsheets, bank apps and chat threads each show part of this. None of them answers the question that matters: what can I safely pay today?",
        ],
      },
      {
        heading: "From problem to solution",
        body: [
          "I started the hackathon building on Morva, my checkout project. About two weeks before the deadline I changed direction and rebuilt the work around one idea: promised, received, set aside and paid are four different things, and an organiser needs to see each one.",
        ],
        list: [
          {
            title: "Track money by its real state",
            text: "A sponsor's promise never counts as cash. It moves to received only when the money arrives.",
          },
          {
            title: "Let sponsors pay from where they are",
            text: "They open a link and send what they already hold. They do not need a Pact account.",
          },
          {
            title: "Agree before paying",
            text: "The organiser and the person being paid both approve the amount and dates, so the terms are clear before money moves.",
          },
          {
            title: "Keep the technology out of sight",
            text: "People sign in with Google or email and approve with a fingerprint or face. The screens talk about funding and payments, not wallets and networks.",
          },
        ],
        // TODO: add public/work/pact/payment.png as `image`, with its real size
        // and alt text. Caption: "A test payment, marked paid only after
        // delivery was confirmed."
      },
      {
        heading: "What real money taught me",
        body: [
          "I tested Pact with small amounts of real money, and that shaped its most important rule: do not trust a status message, check that the money arrived.",
          "After the hackathon I extended Pact for a second one, NEAR Hackathon. In one test the payment had been delivered within minutes, but the payment service still reported it as pending hours later. So I changed Pact to check the delivery itself. A payment is marked paid only when the right person has received the right amount. If Pact cannot be sure, it says the payment is still on its way.",
        ],
      },
      {
        heading: "The result",
        body: [
          "Pact placed 3rd in the Aurora Intents bounty at Monad Metropolis. It is live, and it has moved real money from sponsor to payee in testing.",
        ],
        image: {
          src: "/work/pact/award.png",
          alt: "Post from Aurora (@auroraisnear) announcing the Aurora Intents × Monad Metropolis Hackathon winners: 1st Invoices on Monad, 2nd Kova, 3rd Pact by @codeX_james, described as one workspace for event funds. Below it, a Metropolis Winners graphic lists the same three projects.",
          width: 1184,
          height: 1460,
          caption: "Aurora's announcement of the Aurora Intents bounty winners",
        },
      },
    ],
  },
  {
    slug: "alonq",
    logo: "/product-logos/alonq/alonq-mark-light.svg",
    logoDark: "/product-logos/alonq/alonq-mark-dark.svg",
    name: "ALONQ",
    summary:
      "Copy a trader's tokenized stock trades from a vault you own, without handing over your keys.",
    year: 2026,
    role: "Product, design and engineering",
    stack: [
      "Solidity",
      "Foundry",
      "Reactive Network",
      "Next.js",
      "TypeScript",
      "wagmi",
      "Chainlink",
      "Uniswap v4",
    ],
    // TODO: add `proof` once the Reactive Omni Buildathon result is known.
    color: "#0F3D2E",
    video: {
      src: "/alonq-demo-web.mp4",
      mobileSrc: "/alonq-demo-mobile.mp4",
      poster: "/alonq-demo-poster.jpg",
      label: "ALONQ launch video, no sound",
    },
    youtube: { youtubeId: "kZMH9HWaeBY", title: "ALONQ demo video" },
    links: [
      { label: "Live site", href: "https://alonq.xyz" },
      { label: "GitHub", href: "https://github.com/JamesVictor-O/alonq" },
    ],
    sections: [
      {
        heading: "The opportunity",
        body: [
          "ALONQ was built for the Reactive Omni Buildathon, in the Set It and Forget It track. Reactive Network lets a contract watch for events on one chain and act on another, with no server in between.",
          "Robinhood's tokenized stocks, like NVDA and TSLA, trade on its own chain. I wanted to use Reactive for something people already do every day: copy another person's trades.",
        ],
      },
      {
        heading: "The problem",
        body: [
          "Copy trading usually means giving something up. An exchange holds your money, or a bot holds a key that can trade your account. If that service fails or is compromised, so does your money.",
          "Followers also get worse prices than the person they copy, because their order goes in after the leader's. A leader can push the price up, let followers buy, then sell into them.",
          "Tokenized stocks add their own traps. Fake tokens share a stock's name, and the real price stops moving at the weekend while onchain trading carries on.",
        ],
      },
      {
        heading: "From problem to solution",
        body: [
          "I started from one rule: a leader's trade is a signal, not permission to spend someone else's money. So copying had to happen without anyone holding a follower's keys.",
        ],
        list: [
          {
            title: "One vault per follower",
            text: "Each follower's money sits in their own vault. Only they can withdraw, at any time, and every rule they set is enforced by the vault itself.",
          },
          {
            title: "The chain watches, not a server",
            text: "Reactive Network sees the leader's stock trades and tells each vault to copy them. No server in the middle holds a key that could move funds.",
          },
          {
            title: "Copy only real trades",
            text: "A copy happens only when the same transaction really swapped an official stock token. Gifts, wallet moves and fake tickers are ignored.",
          },
          {
            title: "Check against the real price",
            text: "Each copy is checked against the stock's Chainlink price, which no trader can move. If the pool drifts too far from it, the copy is skipped.",
          },
          {
            title: "Explain every skip",
            text: "Every copy or skip is recorded with its reason, and the app shows it in plain words next to the transaction.",
          },
        ],
        closing: [
          "That is also why ALONQ starts with stocks. A stock has an outside price to check against, which is what makes the protection meaningful.",
        ],
      },
      {
        heading: "What testing taught me",
        body: [
          "To check the engine against the real market, I replayed 40 real Robinhood Chain trades through it. None was copied larger than the trader's actual trade, or credited to the wrong person. Where it could not be sure, it copied less or skipped.",
          "Testnet taught me something less obvious. Between two trades, the contract that watches for trades ran out of funds, and the trades in between were lost, not queued. So the app now tells followers when copying has stopped, instead of letting them assume it is still running.",
        ],
      },
      {
        heading: "The result",
        body: [
          "ALONQ is live on testnet, with Base Sepolia standing in for Robinhood Chain. Leader trades were copied by test vaults about 10 to 18 seconds later, and the price check skipped a copy when the pool was further off than a vault allowed. It has not been audited, and mainnet is the next step.",
        ],
        // TODO: add the result and award image, if there is one.
      },
    ],
  },
  {
    slug: "ralli",
    logo: "/product-logos/ralli/ralli-mark-light.png",
    name: "Ralli",
    summary:
      "A social challenge network inside Nimiq Pay. Start a challenge, answer it with a photo or video, and pass it on to a friend.",
    year: 2026,
    role: "Product, design and engineering",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "Nimiq Mini App SDK",
      "Nimiq Hub",
      "Framer Motion",
      "Vercel",
    ],
    // TODO: add `proof` once the Nimiq Mini Apps Competition result is known.
    color: "#66C7DF",
    // TODO: replace `image` with the launch video and poster (`video`) once made.
    image: {
      src: "/work/ralli/cover.png",
      alt: "Ralli's welcome screen: \"Don't just scroll. Show up.\", with cards for today's Ralli, your community and passing it on, and sign-in with one quick signature.",
      width: 2880,
      height: 1556,
    },
    youtube: { youtubeId: "El4pCm2UQ9E", title: "Ralli demo video" },
    links: [
      { label: "Live site", href: "https://ralli-mu.vercel.app" },
      { label: "GitHub", href: "https://github.com/JamesVictor-O/Ralli" },
    ],
    sections: [
      {
        heading: "The opportunity",
        body: [
          "Ralli was built for the Nimiq Mini Apps Competition. Nimiq Pay is a wallet that can run small apps inside it, so an app there starts with something most social apps lack: a way for people to pay each other directly.",
        ],
      },
      {
        heading: "The problem",
        body: [
          "Most social feeds ask you to watch. You scroll, react and move on, and nothing you see asks you to make something yourself.",
          "Challenges are the exception, because they spread from friend to friend. But once one leaves the first post it is hard to follow, and there is no simple way to see who passed it to whom, or to reward the people who took part.",
        ],
      },
      {
        heading: "From problem to solution",
        body: [
          "I built Ralli around one loop: discover a challenge, join it, respond, see everyone's take, then pass it on. Every post is a reason for someone else to create something.",
        ],
        list: [
          {
            title: "Respond to see the rest",
            text: "Other people's responses open up once you post your own, or if you started the challenge. Taking part is what unlocks the social side.",
          },
          {
            title: "Pass it on, and see where it goes",
            text: "Each Pass It On invitation can be tracked as it is opened, accepted and answered, so friend-to-friend challenges build into chains you can explore.",
          },
          {
            title: "Reasons to come back",
            text: "Daily Rallis give a recurring prompt, and communities give people with shared interests a place to show up together.",
          },
          {
            title: "Rewards go straight to people",
            text: "Boosts and tips are sent in NIM directly to the verified creator or author. Ralli never holds anyone's money.",
          },
          {
            title: "The wallet keeps the keys",
            text: "Nimiq Pay handles keys and every approval. Signing in means signing a one-time message that expires after five minutes and moves no money.",
          },
        ],
      },
      {
        heading: "The result",
        body: [
          "Ralli is live and runs inside Nimiq Pay, with Nimiq Hub as a fallback in a regular browser. People can create public or invite-only challenges, respond with text, photos or video, join communities and tip each other in NIM. It is open source under the MIT License.",
        ],
        // TODO: add screenshots and the competition result, if there is one.
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
