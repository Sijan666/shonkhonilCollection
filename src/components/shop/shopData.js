import { FaRegHeart, FaStar } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";

export const SHOP_CATEGORIES = [
  "All",
  "Lawn Suits",
  "Bridal & Festive",
  "Silk & Muslin",
  "Luxury Pret",
  "Unstitched",
];

export const SHOP_FABRICS = [
  "Pure Lawn",
  "Jamdani Silk",
  "Muslin",
  "Organza",
  "Cotton",
];

export const PRICE_BRACKETS = [
  { id: "under-3500", label: "Under ৳3,500", min: 0, max: 3499 },
  { id: "3500-6000", label: "৳3,500–৳6,000", min: 3500, max: 6000 },
  { id: "6000-plus", label: "৳6,000+", min: 6001, max: 15000 },
];

export const SHOP_TAGS = ["New Arrivals", "Best Sellers", "Discounted"];

export const SORT_OPTIONS = [
  "Featured",
  "Price: Low to High",
  "Price: High to Low",
  "Newest First",
  "Top Rated",
];

export const SHOP_ICONS = {
  wishlist: FaRegHeart,
  star: FaStar,
  cart: FiShoppingBag,
};

export const SHOP_PRODUCTS = [
  {
    id: "sh-01",
    slug: "embroidered-premium-three-piece",
    badge: "Best Seller",
    badgeClass: "bg-[rgba(9,27,54,0.85)] text-[#f9f9ff]",
    category: "Luxury Pret",
    fabric: "Pure Lawn",
    rating: "4.9",
    reviews: "(128)",
    title: "Embroidered Premium Three-Piece",
    price: "৳ 2,450",
    priceValue: 2450,
    oldPrice: "৳ 2,990",
    discount: "-18%",
    inStock: true,
    tags: ["Best Sellers", "Discounted"],
    isFeatured: true,
    createdOrder: 14,
    image: "/images/sections/featured-1.png",
    imagePosition: "left-[-9.45%] top-[-7.61%] h-[146.82%] w-[109.35%]",
    description:
      "Intricately hand-embroidered neckline and breathable pure lawn dupatta tailored for effortless daytime poise.",
  },
  {
    id: "sh-02",
    slug: "elegant-lawn-three-piece",
    badge: "New",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Lawn Suits",
    fabric: "Pure Lawn",
    rating: "4.8",
    reviews: "(94)",
    title: "Elegant Lawn Three-Piece",
    price: "৳ 2,200",
    priceValue: 2200,
    inStock: true,
    tags: ["New Arrivals"],
    isFeatured: true,
    createdOrder: 16,
    image: "/images/sections/featured-2.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
    description:
      "Crisp summer lawn three-piece featuring delicate floral threadwork and a flowing chiffon-accented shawl.",
  },
  {
    id: "sh-03",
    slug: "graceful-pakistani-silk-suit",
    badge: "Trending",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Silk & Muslin",
    fabric: "Jamdani Silk",
    rating: "5.0",
    reviews: "(210)",
    title: "Graceful Pakistani Silk Suit",
    price: "৳ 3,950",
    priceValue: 3950,
    oldPrice: "৳ 4,800",
    discount: "-18%",
    inStock: true,
    tags: ["New Arrivals", "Best Sellers", "Discounted"],
    isFeatured: true,
    createdOrder: 15,
    image: "/images/sections/featured-3.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
    description:
      "Lustrous silk-blend silhouette accented with heritage zari borders and tailored trouser finish.",
  },
  {
    id: "sh-04",
    slug: "royal-embroidered-kurti",
    badge: "Hot",
    badgeClass: "bg-[#ffdad6] text-[#93000a]",
    category: "Luxury Pret",
    fabric: "Cotton",
    rating: "4.7",
    reviews: "(76)",
    title: "Royal Embroidered Kurti",
    price: "৳ 1,750",
    priceValue: 1750,
    inStock: true,
    tags: ["Best Sellers"],
    isFeatured: true,
    createdOrder: 10,
    image: "/images/sections/featured-4.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
    description:
      "Refined everyday luxury kurti crafted in combed cotton with artisanal resham embroidery.",
  },
  {
    id: "sh-05",
    slug: "premium-chiffon-festive-saree",
    badge: "Limited",
    badgeClass: "bg-[#333d4c] text-white",
    category: "Bridal & Festive",
    fabric: "Organza",
    rating: "4.9",
    reviews: "(145)",
    title: "Premium Chiffon Festive Saree",
    price: "৳ 4,850",
    priceValue: 4850,
    oldPrice: "৳ 5,800",
    discount: "-16%",
    inStock: true,
    tags: ["New Arrivals", "Discounted"],
    isFeatured: true,
    createdOrder: 13,
    image: "/images/sections/featured-5.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
    description:
      "Featherlight festive drape finished with hand-beaded scalloped edges and matching unstitched blouse.",
  },
  {
    id: "sh-06",
    slug: "classic-cotton-three-piece",
    badge: "Restocked",
    badgeClass: "bg-[#333d4c] text-white",
    category: "Unstitched",
    fabric: "Cotton",
    rating: "4.8",
    reviews: "(88)",
    title: "Classic Cotton Three-Piece",
    price: "৳ 1,890",
    priceValue: 1890,
    inStock: true,
    tags: [],
    isFeatured: false,
    createdOrder: 8,
    image: "/images/sections/featured-6.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
    description:
      "Unstitched fine cotton ensemble with generous fabric yardage for bespoke atelier tailoring.",
  },
  {
    id: "sh-07",
    slug: "luxury-organza-party-wear",
    badge: "-17%",
    badgeClass: "bg-[#ba1a1a] text-white",
    category: "Bridal & Festive",
    fabric: "Organza",
    rating: "5.0",
    reviews: "(64)",
    title: "Luxury Organza Party Wear",
    price: "৳ 5,250",
    priceValue: 5250,
    oldPrice: "৳ 6,300",
    discount: "-17%",
    inStock: true,
    tags: ["Discounted"],
    isFeatured: true,
    createdOrder: 12,
    image: "/images/sections/featured-7.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
    description:
      "Sheer organza overlay embellished with subtle sequin motifs for evening receptions and Eid soirées.",
  },
  {
    id: "sh-08",
    slug: "dhakai-muslin-floral-saree",
    badge: "Popular",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Silk & Muslin",
    fabric: "Muslin",
    rating: "4.9",
    reviews: "(112)",
    title: "Dhakai Muslin Floral Saree",
    price: "৳ 6,450",
    priceValue: 6450,
    inStock: true,
    tags: ["Best Sellers"],
    isFeatured: true,
    createdOrder: 11,
    image: "/images/sections/featured-8.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
    description:
      "Handloom-inspired muslin weave adorned with botanical motifs and delicate gold-thread pallu.",
  },
  {
    id: "sh-09",
    slug: "velvet-zari-party-ensemble",
    badge: "★ 5.0 Rated",
    badgeClass: "bg-[#005fa8] text-white",
    category: "Bridal & Festive",
    fabric: "Jamdani Silk",
    rating: "5.0",
    reviews: "(340)",
    title: "Velvet Zari Party Ensemble",
    price: "৳ 6,850",
    priceValue: 6850,
    oldPrice: "৳ 7,900",
    discount: "-13%",
    inStock: true,
    tags: ["Best Sellers", "Discounted"],
    isFeatured: true,
    createdOrder: 9,
    image: "/images/sections/bestseller-1.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
    description:
      "Regal evening ensemble featuring rich zari work, structured silhouette, and hand-finished dupatta.",
  },
  {
    id: "sh-10",
    slug: "pastel-chikankari-kurti",
    badge: "Top Choice",
    badgeClass: "bg-[#5d4dbd] text-white",
    category: "Luxury Pret",
    fabric: "Cotton",
    rating: "4.9",
    reviews: "(185)",
    title: "Pastel Chikankari Kurti",
    price: "৳ 1,650",
    priceValue: 1650,
    inStock: true,
    tags: ["Best Sellers"],
    isFeatured: false,
    createdOrder: 7,
    image: "/images/sections/bestseller-2.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
    description:
      "Soft pastel chikankari needlework on breathable cotton for understated daytime elegance.",
  },
  {
    id: "sh-11",
    slug: "digital-print-lawn-3-piece",
    badge: "Fast Selling",
    badgeClass: "bg-[#006581] text-white",
    category: "Lawn Suits",
    fabric: "Pure Lawn",
    rating: "4.8",
    reviews: "(215)",
    title: "Digital Print Lawn 3-Piece",
    price: "৳ 2,150",
    priceValue: 2150,
    oldPrice: "৳ 2,600",
    discount: "-17%",
    inStock: true,
    tags: ["Best Sellers", "Discounted"],
    isFeatured: false,
    createdOrder: 6,
    image: "/images/sections/bestseller-3.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
    description:
      "Vibrant botanical digital print on Swiss-finished lawn with contrasting embroidered hemline.",
  },
  {
    id: "sh-12",
    slug: "banarasi-georgette-saree",
    badge: "Heirloom",
    badgeClass: "bg-[#091b36] text-white",
    category: "Silk & Muslin",
    fabric: "Jamdani Silk",
    rating: "4.9",
    reviews: "(190)",
    title: "Banarasi Georgette Saree",
    price: "৳ 7,450",
    priceValue: 7450,
    oldPrice: "৳ 8,600",
    discount: "-13%",
    inStock: true,
    tags: ["Best Sellers", "Discounted"],
    isFeatured: true,
    createdOrder: 5,
    image: "/images/sections/bestseller-4.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
    description:
      "Timeless heirloom Banarasi weave in pure silk georgette with luminous metallic thread detailing.",
  },
  {
    id: "sh-13",
    slug: "ivory-jamdani-muslin-ensemble",
    badge: "Atelier Edit",
    badgeClass: "bg-[#091b36] text-white",
    category: "Silk & Muslin",
    fabric: "Muslin",
    rating: "4.9",
    reviews: "(78)",
    title: "Ivory Jamdani Muslin Ensemble",
    price: "৳ 5,900",
    priceValue: 5900,
    inStock: true,
    tags: ["New Arrivals"],
    isFeatured: false,
    createdOrder: 15,
    image: "/images/sections/insta-1.png",
    imagePosition: "left-[-64.69%] top-0 h-full w-[229.38%]",
    description:
      "Signature ivory muslin crafted on traditional pit looms with delicate geometric jamdani motifs.",
  },
  {
    id: "sh-14",
    slug: "azure-festive-unstitched-lawn",
    badge: "New",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Unstitched",
    fabric: "Pure Lawn",
    rating: "4.7",
    reviews: "(52)",
    title: "Azure Festive Unstitched Lawn",
    price: "৳ 2,950",
    priceValue: 2950,
    inStock: true,
    tags: ["New Arrivals"],
    isFeatured: false,
    createdOrder: 4,
    image: "/images/sections/insta-2.png",
    imagePosition: "left-[-64.69%] top-0 h-full w-[229.38%]",
    description:
      "Three-piece unstitched pure lawn fabric set paired with an embroidered organza dupatta.",
  },
  {
    id: "sh-15",
    slug: "midnight-teal-couture-lehenga",
    badge: "Sold Out",
    badgeClass: "bg-[#64748b] text-white",
    category: "Bridal & Festive",
    fabric: "Organza",
    rating: "5.0",
    reviews: "(134)",
    title: "Midnight Teal Couture Lehenga",
    price: "৳ 9,200",
    priceValue: 9200,
    inStock: false,
    tags: ["Best Sellers"],
    isFeatured: false,
    createdOrder: 3,
    image: "/images/sections/insta-3.png",
    imagePosition: "left-[-61.89%] top-0 h-full w-[223.77%]",
    description:
      "Bespoke bridal lehenga in layered organza with hand-applied dabka and pearl embellishments.",
  },
  {
    id: "sh-16",
    slug: "heritage-muslin-unstitched-set",
    badge: "Limited",
    badgeClass: "bg-[#2796b4] text-white",
    category: "Unstitched",
    fabric: "Muslin",
    rating: "4.8",
    reviews: "(67)",
    title: "Heritage Muslin Unstitched Set",
    price: "৳ 4,150",
    priceValue: 4150,
    oldPrice: "৳ 4,900",
    discount: "-15%",
    inStock: true,
    tags: ["New Arrivals", "Discounted"],
    isFeatured: false,
    createdOrder: 2,
    image: "/images/sections/insta-4.png",
    imagePosition: "left-[-61.88%] top-0 h-full w-[223.77%]",
    description:
      "Fine unstitched muslin suit length with woven border trims for custom-fitted festive attire.",
  },
];

export const PRODUCT_SIZES = ["XS", "S", "M", "L", "XL"];

const CATEGORY_GALLERY_MAP = {
  "Luxury Pret": [
    "/images/sections/featured-1.png",
    "/images/sections/featured-4.png",
    "/images/sections/bestseller-2.png",
    "/images/sections/collection-editorial.png",
  ],
  "Lawn Suits": [
    "/images/sections/featured-2.png",
    "/images/sections/bestseller-3.png",
    "/images/sections/insta-2.png",
    "/images/sections/featured-6.png",
  ],
  "Silk & Muslin": [
    "/images/sections/featured-3.png",
    "/images/sections/featured-8.png",
    "/images/sections/bestseller-4.png",
    "/images/sections/insta-1.png",
  ],
  "Bridal & Festive": [
    "/images/sections/featured-5.png",
    "/images/sections/featured-7.png",
    "/images/sections/bestseller-1.png",
    "/images/sections/insta-3.png",
  ],
  Unstitched: [
    "/images/sections/featured-6.png",
    "/images/sections/insta-2.png",
    "/images/sections/insta-4.png",
    "/images/sections/promo-banner.png",
  ],
};

export function getProductBySlug(slug) {
  if (!slug) return null;
  return SHOP_PRODUCTS.find((item) => item.slug === slug) ?? null;
}

export function getProductGallery(product) {
  if (!product) return [];
  const pool = CATEGORY_GALLERY_MAP[product.category] || [
    "/images/sections/featured-1.png",
    "/images/sections/collection-editorial.png",
    "/images/sections/insta-1.png",
    "/images/sections/insta-4.png",
  ];
  const unique = [product.image, ...pool.filter((img) => img !== product.image)];
  return unique.slice(0, 4);
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return SHOP_PRODUCTS.slice(0, limit);
  const sameCategory = SHOP_PRODUCTS.filter(
    (item) => item.slug !== product.slug && item.category === product.category
  );
  const others = SHOP_PRODUCTS.filter(
    (item) => item.slug !== product.slug && item.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getProductRichDetails(product) {
  const fabric = product?.fabric || "Pure Handloom";
  const category = product?.category || "Couture";

  return {
    craftsmanship: [
      `Woven and finished by master Bangladeshi artisans with signature ${fabric} drape and breathable comfort.`,
      `Tailored in our Banani atelier featuring reinforced French seams, delicate border finishing, and balanced silhouette proportions.`,
      `Each ${category.toLowerCase()} piece undergoes a 3-stage quality check for colorfastness, stitch density, and heirloom longevity.`,
    ],
    fabricCare: [
      { label: "Primary Fabric", value: fabric },
      { label: "Weave & Finish", value: "Hand-finished artisanal weave" },
      { label: "Wash Care", value: "Dry clean recommended or gentle cold hand wash" },
      { label: "Ironing", value: "Steam iron on low heat from reverse side" },
      { label: "Storage", value: "Store folded in breathable muslin wrap away from direct sunlight" },
    ],
    shippingReturns: [
      {
        title: "Dhaka Metro Express",
        detail: "24–48 hours doorstep delivery across Dhaka City (৳ 70 flat fee, free over ৳ 5,000).",
      },
      {
        title: "Nationwide Courier",
        detail: "2–4 business days across all 64 districts of Bangladesh with Cash on Delivery.",
      },
      {
        title: "Easy 7-Day Exchange",
        detail: "Complimentary size exchange or store credit within 7 days for unworn pieces with original tags.",
      },
    ],
    reviews: [
      {
        id: "rev-1",
        author: "Tasnim Rahman",
        location: "Gulshan, Dhaka",
        rating: 5,
        date: "2 weeks ago",
        verified: true,
        comment:
          "The fabric feels weightless and the embroidery is even finer in person. Received so many compliments at our family dawat.",
      },
      {
        id: "rev-2",
        author: "Nusrat Jahan",
        location: "Chattogram",
        rating: 5,
        date: "1 month ago",
        verified: true,
        comment:
          "True to size and arrived in signature Shonkhonil packaging within 3 days. Worth every taka.",
      },
      {
        id: "rev-3",
        author: "Farhana Karim",
        location: "Sylhet",
        rating: 4,
        date: "1 month ago",
        verified: true,
        comment:
          "Gorgeous drape and color tone. Cash on delivery was smooth and the tailoring finish is boutique-grade.",
      },
    ],
  };
}
