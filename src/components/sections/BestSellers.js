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
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="flex w-full flex-col gap-4 bg-[#f8fafc] px-[14px] py-[24px] md:hidden"
        id="bestsellers-mobile"
      >
        <div className="flex w-full items-end justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-[18px] font-bold leading-[28px] text-[#0f172a]">
              Customer Favourites
            </h2>
            <p className="text-[11px] leading-[16.5px] text-[#64748b]">
              Our most coveted silhouettes, celebrated across Bangladesh.
            </p>
          </div>
          <Link
            className="shrink-0 whitespace-nowrap text-[12px] font-semibold leading-4 text-[#0d6970]"
            href="#bestsellers"
          >
            View All →
          </Link>
        </div>

        <div className="grid w-full grid-cols-2 gap-3">
          {products.map((product) => (
            <article
              className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[12px] border border-[#c3c3c3] bg-white p-px shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
              key={product.title}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f1f5f9]">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
                <span
                  className={`absolute left-2 top-2 rounded-[4px] px-2 py-[2px] text-[9px] font-bold leading-[13.5px] uppercase ${product.badgeClass}`}
                >
                  {product.badge}
                </span>
                <button
                  aria-label={`Add ${product.title} to wishlist`}
                  className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-white/90 shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                  type="button"
                >
                  <Image
                    src={icons.wishlist}
                    alt=""
                    width={12}
                    height={11}
                    className="shrink-0"
                    style={{ width: "auto", height: "auto" }}
                  />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-2 p-[10px]">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="min-w-0 truncate text-[10px] font-semibold leading-[15px] tracking-[0.5px] text-[#0d6970] uppercase">
                      {product.category}
                    </span>
                    <span className="flex shrink-0 items-center gap-0.5 text-[10px] font-bold leading-[15px] text-[#f59e0b]">
                      <Image
                        src={icons.star}
                        alt=""
                        width={9}
                        height={9}
                        className="shrink-0"
                        style={{ width: "auto", height: "auto" }}
                      />
                      <span>{product.rating}</span>
                      <span className="text-[#94a3b8]">{product.reviews}</span>
                    </span>
                  </div>

                  <h3 className="truncate text-[12px] font-semibold leading-4 text-[#0f172a]">
                    {product.title}
                  </h3>

                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-[14px] font-bold leading-5 text-[#0f172a]">
                      {product.price}
                    </span>
                    {product.oldPrice && (
                      <span className="text-[10px] leading-[15px] text-[#94a3b8] line-through">
                        {product.oldPrice}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  className="flex h-[28.5px] w-full items-center justify-center gap-1 rounded-[30px] bg-[#2796b4] text-[11px] font-semibold text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
                  type="button"
                >
                  <Image
                    src={icons.cart}
                    alt=""
                    width={9}
                    height={10}
                    className="shrink-0"
                    style={{ width: "auto", height: "auto" }}
                  />
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0`}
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
              style={{ width: "auto", height: "auto" }}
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
    </>
  );
}
