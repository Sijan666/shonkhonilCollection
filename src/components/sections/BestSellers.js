import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import inter from "../ui/inter";
import ProductCard from "./ProductCard";

const products = [
  {
    badge: "★ 5.0 Rated",
    badgeClass: "bg-[#005fa8] text-white",
    category: "Velvet Edit",
    rating: "5.0",
    reviews: "(340)",
    title: "Velvet Zari Party Wear",
    price: "৳ 3,850",
    oldPrice: "৳ 4,500",
    image: "/images/sections/bestseller-1.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    badge: "Top Choice",
    badgeClass: "bg-[#5d4dbd] text-white",
    category: "Chikankari",
    rating: "4.9",
    reviews: "(185)",
    title: "Pastel Chikankari Kurti",
    price: "৳ 1,650",
    image: "/images/sections/bestseller-2.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    badge: "Fast Selling",
    badgeClass: "bg-[#006581] text-white",
    category: "Summer Lawn",
    rating: "4.8",
    reviews: "(215)",
    title: "Digital Print Lawn 3-Piece",
    price: "৳ 2,150",
    oldPrice: "৳ 2,600",
    image: "/images/sections/bestseller-3.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "Heirloom",
    badgeClass: "bg-[#091b36] text-white",
    category: "Heritage Saree",
    rating: "4.9",
    reviews: "(190)",
    title: "Banarasi Georgette Saree",
    price: "৳ 3,450",
    oldPrice: "৳ 4,200",
    image: "/images/sections/bestseller-4.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
];

const icons = {
  wishlist: "/images/sections/bestseller-wishlist.svg",
  star: "/images/sections/bestseller-star.svg",
  cart: "/images/sections/bestseller-cart.svg",
};

export default function BestSellers() {
  return (
    <Container
      as="section"
      className={`${inter} pt-2 !px-3 sm:!px-4 lg:!px-0`}
      id="bestsellers"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2 className="pt-0.5 text-[clamp(28px,3.3vw,40px)] font-semibold leading-[1.2] text-[#091b36]">
              Customer Favourites
            </h2>
            <p className="text-[16px] leading-6 text-[#404752]">
              Our most coveted silhouettes, celebrated by fashion connoisseurs
              across the nation.
            </p>
          </div>
          <Link
            className="flex shrink-0 items-center gap-1 self-end whitespace-nowrap text-[14px] font-bold leading-5 text-[#2796b4] sm:self-auto"
            href="#bestsellers"
          >
            View All Bestsellers
            <Image
              src="/images/sections/bestseller-arrow.svg"
              alt=""
              width={11}
              height={11}
            />
          </Link>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              icons={icons}
              key={product.title}
              product={product}
              variant="bestseller"
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
