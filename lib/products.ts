import type { Locale } from "./i18n";

type Localized = Record<Locale, string>;

export type Product = {
  slug: string;
  name: string;
  bangla: string;
  description: Localized;
  image: { src: string; width: number; height: number };
  /** Photo shows the pack beside a serving, so it needs a wider space. */
  wide?: boolean;
};

export type Shelf = { id: string; title: Localized; products: Product[] };

const image = (file: string, width: number, height: number) => ({
  src: `/products/${file}.webp`,
  width,
  height,
});

// Names follow the packs. Descriptions cover only what the packs and photos
// show; ingredients, weights and shelf life still need to come from the client.
export const shelves: Shelf[] = [
  {
    id: "bread-and-toast",
    title: { en: "Bread and toast", bn: "ব্রেড ও টোস্ট" },
    products: [
      {
        slug: "family-bread",
        name: "Family Bread",
        bangla: "ফ্যামিলি ব্রেড",
        description: {
          en: "Soft sliced loaf for the breakfast table.",
          bn: "সকালের নাস্তার জন্য নরম স্লাইস ব্রেড।",
        },
        image: image("family-bread", 683, 1000),
      },
      {
        slug: "premium-bread",
        name: "Premium Bread",
        bangla: "প্রিমিয়াম ব্রেড",
        description: {
          en: "Our premium sliced loaf, in the purple pack.",
          bn: "বেগুনি প্যাকেটে আমাদের প্রিমিয়াম স্লাইস ব্রেড।",
        },
        image: image("premium-bread", 640, 1100),
      },
      {
        slug: "toast",
        name: "Toast",
        bangla: "টোস্ট",
        description: {
          en: "Crisp twice-baked slices, made for dipping in tea.",
          bn: "দুবার সেঁকা মচমচে টোস্ট, চায়ে ডুবিয়ে খাওয়ার জন্য।",
        },
        image: image("toast", 1640, 1000),
        wide: true,
      },
      {
        slug: "premium-toast",
        name: "Premium Toast",
        bangla: "প্রিমিয়াম টোস্ট",
        description: {
          en: "Slim, crunchy toast fingers.",
          bn: "সরু, মচমচে টোস্ট স্টিক।",
        },
        image: image("premium-toast", 987, 974),
      },
    ],
  },
  {
    id: "savoury-snacks",
    title: { en: "Savoury snacks", bn: "নোনতা স্ন্যাকস" },
    products: [
      {
        slug: "chanachur",
        name: "Chanachur",
        bangla: "চানাচুর",
        description: {
          en: "Crunchy, spicy snack mix with peanuts.",
          bn: "চিনাবাদাম মেশানো কুড়মুড়ে ঝাল চানাচুর।",
        },
        image: image("chanachur", 783, 1000),
      },
      {
        slug: "nimok-para",
        name: "Nimok Para",
        bangla: "নিমকপাড়া",
        description: {
          en: "Crisp, salted, diamond-cut pastry bites.",
          bn: "বরফি আকারে কাটা মচমচে নোনতা নিমকপাড়া।",
        },
        image: image("nimok", 784, 1000),
      },
      {
        slug: "chira-vhaga",
        name: "Chira Vhaga",
        bangla: "চিড়া ভাজা",
        description: {
          en: "Light, crispy fried flattened rice with peanuts.",
          bn: "চিনাবাদাম মেশানো হালকা মচমচে চিড়া ভাজা।",
        },
        image: image("chira", 815, 1000),
      },
    ],
  },
  {
    id: "cookies-and-semai",
    title: { en: "Cookies and semai", bn: "কুকিজ ও সেমাই" },
    products: [
      {
        slug: "fair-break-cookies",
        name: "Fair Break Cookies",
        bangla: "ফেয়ার ব্রেক কুকিজ",
        description: {
          en: "Round, crumbly cookies in a clear tub.",
          bn: "স্বচ্ছ কৌটায় গোল, ঝুরঝুরে কুকিজ।",
        },
        image: image("cookies", 880, 436),
        wide: true,
      },
      {
        slug: "lachcha-semai",
        name: "Lachcha Semai",
        bangla: "লাচ্ছা সেমাই",
        description: {
          en: "Fine vermicelli for the classic milk dessert.",
          bn: "দুধ সেমাই রান্নার জন্য মিহি লাচ্ছা সেমাই।",
        },
        image: image("lachcha-semai", 1357, 900),
        wide: true,
      },
      {
        slug: "premium-lachcha-semai",
        name: "Premium Lachcha Semai",
        bangla: "প্রিমিয়াম লাচ্ছা সেমাই",
        description: {
          en: "Our premium semai, in a stand-up pouch.",
          bn: "স্ট্যান্ড-আপ পাউচে আমাদের প্রিমিয়াম সেমাই।",
        },
        image: image("premium-semai", 1071, 760),
        wide: true,
      },
      {
        slug: "special-lachcha-semai",
        name: "Special Lachcha Semai",
        bangla: "স্পেশাল লাচ্ছা সেমাই",
        description: {
          en: "A gift bag of semai for Eid and family visits.",
          bn: "ঈদ ও বেড়াতে যাওয়ার জন্য উপহারের ব্যাগে সেমাই।",
        },
        image: image("special-semai", 612, 1200),
      },
    ],
  },
];

const all = shelves.flatMap((shelf) => shelf.products);

/** Single packs that stand on the home page shelf, left to right. */
export const heroProducts = [
  "family-bread",
  "chanachur",
  "premium-bread",
  "nimok-para",
  "premium-toast",
  "chira-vhaga",
  "special-lachcha-semai",
].map((slug) => all.find((product) => product.slug === slug)!);
