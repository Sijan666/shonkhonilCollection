import Image from "next/image";
import Container from "../ui/Container";
import inter from "../ui/inter";
import ProductCard from "./ProductCard";

const filters = [
  "All Creations",
  "New Arrivals",
  "Three-Piece",
  "Pakistani",
  "Saree",
  "Kurti",
  "Best Sellers",
  "Offers",
];

const products = [
  {
    badge: "Best Seller",
    badgeClass: "bg-[rgba(9,27,54,0.8)] text-[#f9f9ff]",
    category: "Three-Piece",
    rating: "4.9",
    reviews: "(128)",
    title: "Embroidered Premium Three-",
    price: "৳ 2,450",
    oldPrice: "৳ 2,990",
    discount: "-18%",
    image: "/images/sections/featured-1.png",
    imagePosition:
      "left-[-9.45%] top-[-7.61%] h-[146.82%] w-[109.35%]",
  },
  {
    badge: "New",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Summer Lawn",
    rating: "4.8",
    reviews: "(94)",
    title: "Elegant Lawn Three-Piece",
    price: "৳ 2,200",
    image: "/images/sections/featured-2.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "Trending",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Pakistani",
    rating: "5.0",
    reviews: "(210)",
    title: "Graceful Pakistani Silk Suit",
    price: "৳ 1,950",
    oldPrice: "৳ 2,400",
    discount: "-19%",
    image: "/images/sections/featured-3.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    badge: "Hot",
    badgeClass: "bg-[#ffdad6] text-[#93000a]",
    category: "Kurti",
    rating: "4.7",
    reviews: "(76)",
    title: "Royal Embroidered Kurti",
    price: "৳ 1,750",
    image: "/images/sections/featured-4.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    badge: "Limited",
    badgeClass: "bg-[#333d4c] text-white",
    category: "Saree",
    rating: "4.9",
    reviews: "(145)",
    title: "Premium Chiffon Saree",
    price: "৳ 2,850",
    oldPrice: "৳ 3,400",
    discount: "-16%",
    image: "/images/sections/featured-5.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "Restocked",
    badgeClass: "bg-[#333d4c] text-white",
    category: "Daily Wear",
    rating: "4.8",
    reviews: "(88)",
    title: "Classic Cotton Three-Piece",
    price: "৳ 1,890",
    image: "/images/sections/featured-6.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "-17%",
    badgeClass: "bg-[#ba1a1a] text-white",
    category: "Festive",
    rating: "5.0",
    reviews: "(64)",
    title: "Luxury Organza Party Wear",
    price: "৳ 3,250",
    oldPrice: "৳ 3,900",
    discount: "-17%",
    image: "/images/sections/featured-7.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "Popular",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Traditional",
    rating: "4.9",
    reviews: "(112)",
    title: "Elegant Floral Printed Saree",
    price: "৳ 2,650",
    image: "/images/sections/featured-8.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
];

const icons = {
  wishlist: "/images/sections/featured-wishlist.svg",
  star: "/images/sections/featured-star.svg",
  cart: "/images/sections/featured-cart.svg",
};

export default function FeaturedProducts() {
  return (
    <Container
      as="section"
      className={`${inter} pt-2 !px-3 sm:!px-4 lg:!px-0`}
      id="featured-products"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            aria-label="Product categories"
            className="flex min-w-0 max-w-full gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
          >
            {filters.map((filter, index) => (
              <button
                aria-pressed={index === 0}
                className={`h-10 shrink-0 rounded-full px-4 py-1 text-[14px] font-semibold leading-5 whitespace-nowrap shadow-[0_1px_1px_rgba(0,0,0,0.05)] ${
                  index === 0
                    ? "bg-[#2796b4] text-white"
                    : "bg-[rgba(255,255,255,0.8)] text-[#404752]"
                }`}
                key={filter}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1 self-end text-[14px] leading-5 text-[#404752]">
            <span>Sort by:</span>
            <button
              aria-label="Sort products by Popular"
              className="flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.8)] py-1 pr-3 pl-4 font-semibold text-[#091b36] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[8px]"
              type="button"
            >
              Popular
              <Image
                src="/images/sections/featured-chevron.svg"
                alt=""
                width={7}
                height={5}
              />
            </button>
          </div>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              icons={icons}
              key={product.title}
              product={product}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
