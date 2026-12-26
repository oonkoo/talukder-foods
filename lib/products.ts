export type Product = {
  slug: string;
  name: string;
  bangla: string;
  description: string;
  image: { src: string; width: number; height: number };
  /** Photo shows the pack beside a serving, so it needs a wider space. */
  wide?: boolean;
};

export type Shelf = { id: string; title: string; products: Product[] };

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
    title: "Bread and toast",
    products: [
      {
        slug: "family-bread",
        name: "Family Bread",
        bangla: "ফ্যামিলি ব্রেড",
        description: "Soft sliced loaf for the breakfast table.",
        image: image("family-bread", 683, 1000),
      },
      {
        slug: "premium-bread",
        name: "Premium Bread",
        bangla: "প্রিমিয়াম ব্রেড",
        description: "Our premium sliced loaf, in the purple pack.",
        image: image("premium-bread", 640, 1100),
      },
      {
        slug: "toast",
        name: "Toast",
        bangla: "টোস্ট",
        description: "Crisp twice-baked slices, made for dipping in tea.",
        image: image("toast", 1640, 1000),
        wide: true,
      },
      {
        slug: "premium-toast",
        name: "Premium Toast",
        bangla: "প্রিমিয়াম টোস্ট",
        description: "Slim, crunchy toast fingers.",
        image: image("premium-toast", 987, 974),
      },
    ],
  },
  {
    id: "savoury-snacks",
    title: "Savoury snacks",
    products: [
      {
        slug: "chanachur",
        name: "Chanachur",
        bangla: "চানাচুর",
        description: "Crunchy, spicy snack mix with peanuts.",
        image: image("chanachur", 783, 1000),
      },
      {
        slug: "nimok-para",
        name: "Nimok Para",
        bangla: "নিমকপাড়া",
        description: "Crisp, salted, diamond-cut pastry bites.",
        image: image("nimok", 784, 1000),
      },
      {
        slug: "chira-vhaga",
        name: "Chira Vhaga",
        bangla: "চিড়া ভাজা",
        description: "Light, crispy fried flattened rice with peanuts.",
        image: image("chira", 815, 1000),
      },
    ],
  },
  {
    id: "cookies-and-semai",
    title: "Cookies and semai",
    products: [
      {
        slug: "fair-break-cookies",
        name: "Fair Break Cookies",
        bangla: "ফেয়ার ব্রেক কুকিজ",
        description: "Round, crumbly cookies in a clear tub.",
        image: image("cookies", 880, 436),
        wide: true,
      },
      {
        slug: "lachcha-semai",
        name: "Lachcha Semai",
        bangla: "লাচ্ছা সেমাই",
        description: "Fine vermicelli for the classic milk dessert.",
        image: image("lachcha-semai", 1357, 900),
        wide: true,
      },
      {
        slug: "premium-lachcha-semai",
        name: "Premium Lachcha Semai",
        bangla: "প্রিমিয়াম লাচ্ছা সেমাই",
        description: "Our premium semai, in a stand-up pouch.",
        image: image("premium-semai", 1071, 760),
        wide: true,
      },
      {
        slug: "special-lachcha-semai",
        name: "Special Lachcha Semai",
        bangla: "স্পেশাল লাচ্ছা সেমাই",
        description: "A gift bag of semai for Eid and family visits.",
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
