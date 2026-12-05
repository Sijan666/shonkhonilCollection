import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import inter from "../ui/inter";

const categories = [
  {
    name: "Three-Piece",
    count: "120+ Styles",
    image: "/images/categories/three-piece.jpg",
    imageWidth: 286,
    imageHeight: 512,
    imagePosition: "left-[-6.79%] top-[-9.5%] h-[153.22%] w-[106.98%]",
  },
  {
    name: "Pakistani Dress",
    count: "85+ Styles",
    image: "/images/categories/pakistani-dress-model.png",
    imageWidth: 512,
    imageHeight: 279,
    imagePosition: "left-[-64.7%] top-0 h-full w-[229.39%]",
  },
  {
    name: "Saree",
    count: "90+ Exclusive",
    image: "/images/categories/saree.jpg",
    imageWidth: 512,
    imageHeight: 286,
    imagePosition: "left-[-61.89%] top-0 h-full w-[223.78%]",
  },
  {
    name: "Kurti",
    count: "60+ Designs",
    image: "/images/categories/kurti.jpg",
    imageWidth: 512,
    imageHeight: 279,
    imagePosition: "left-[-64.7%] top-0 h-full w-[229.39%]",
  },
  {
    name: "Western Wear",
    count: "45+ Styles",
    image: "/images/categories/western-wear.jpg",
    imageWidth: 512,
    imageHeight: 279,
    imagePosition: "left-[-61.89%] top-0 h-full w-[223.78%]",
  },
  {
    name: "Jewellery",
    count: "110+ Pieces",
    image: "/images/categories/jewellery-craft.png",
    imageWidth: 512,
    imageHeight: 279,
    imagePosition: "left-[-64.7%] top-0 h-full w-[229.39%]",
  },
  {
    name: "Bags",
    count: "40+ Luxury",
    image: "/images/categories/bags.jpg",
    imageWidth: 512,
    imageHeight: 279,
    imagePosition: "left-[-64.7%] top-0 h-full w-[229.39%]",
  },
  {
    name: "Accessories",
    count: "35+ Items",
    image: "/images/categories/accessories.jpg",
    imageWidth: 512,
    imageHeight: 279,
    imagePosition: "left-[-64.7%] top-0 h-full w-[229.39%]",
  },
];

function CategoryCard({ category }) {
  return (
    <Link
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-[rgba(255,255,255,0.9)] p-1 shadow-[0_4px_4px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(9,27,54,0.06)]"
      href="#shop"
    >
      <div className="relative mb-1 h-[166.25px] w-full overflow-hidden rounded-xl bg-[#f0f3ff]">
        <Image
          src={category.image}
          alt=""
          width={category.imageWidth}
          height={category.imageHeight}
          className={`absolute max-w-none ${category.imagePosition}`}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,27,54,0.7)_0%,rgba(9,27,54,0)_50%,rgba(9,27,54,0)_100%)] opacity-60" />
      </div>

      <div className="flex w-full flex-col items-center gap-[3px] p-1">
        <h3 className="w-full overflow-hidden text-center text-base font-bold leading-6 whitespace-nowrap text-[#091b36]">
          {category.name}
        </h3>
        <span className="rounded-full bg-[rgba(223,249,255,0.6)] px-1 py-0.5 text-center text-[11.2px] font-semibold leading-[16.8px] text-[#2796b4]">
          {category.count}
        </span>
      </div>
    </Link>
  );
}

export default function CategorySection() {
  return (
    <Container
      as="section"
      className={`${inter} pt-8 !px-3 sm:!px-4 lg:!px-0`}
      id="shop"
    >
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2 className="pt-1 text-[clamp(1.75rem,3.3vw,40px)] font-semibold leading-[1.2] text-[#091b36]">
            Shop by Category
          </h2>
          <p className="text-base leading-6 text-[#404752]">
            Find your exquisite match for wedding soirees, Eid festivities, and
            effortless luxury.
          </p>
        </div>
        <Link
          className="flex shrink-0 items-center gap-1 self-end whitespace-nowrap text-sm font-bold leading-5 text-[#2796b4] sm:self-auto"
          href="#shop"
        >
          View All Categories
          <Image
            src="/images/category-arrow.svg"
            alt=""
            width={11}
            height={11}
            className="h-[10.667px] w-[10.667px]"
          />
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 min-[1184px]:!grid-cols-8">
        {categories.map((category) => (
          <CategoryCard category={category} key={category.name} />
        ))}
      </div>
    </Container>
  );
}
