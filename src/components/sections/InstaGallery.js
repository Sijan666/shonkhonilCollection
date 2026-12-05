import Image from "next/image";
import Container from "../ui/Container";
import inter from "../ui/inter";

const galleryItems = [
  {
    image: "/images/sections/featured-1.png",
    alt: "A model wearing an embroidered teal ensemble",
    position: "left-[-64.69%] top-0 h-full w-[229.38%]",
  },
  {
    image: "/images/categories/bags.jpg",
    alt: "A ShonkHonil gift box and festive stationery",
    position: "left-[-64.69%] top-0 h-full w-[229.38%]",
  },
  {
    image: "/images/sections/featured-6.png",
    alt: "A model walking in a fashion show",
    position: "left-[-61.89%] top-0 h-full w-[223.77%]",
  },
  {
    image: "/images/categories/jewellery-craft.png",
    alt: "Artisan embroidery in progress",
    position: "left-[-61.88%] top-0 h-full w-[223.77%]",
  },
  {
    image: "/images/categories/western-wear.jpg",
    alt: "A model in a contemporary turquoise outfit",
    position: "left-[-61.89%] top-0 h-full w-[223.77%]",
  },
];

export default function InstaGallery() {
  return (
    <Container
      as="section"
      className={`${inter} pt-2 !px-3 sm:!px-4 lg:!px-0`}
      id="instagram-gallery"
    >
      <header className="mb-4">
        <h2 className="text-[clamp(28px,3.3vw,40px)] font-semibold leading-[1.2] text-[#091b36]">
          Follow Our Style @shonkhonil_collection
        </h2>
        <p className="text-[16px] leading-6 text-[#404752]">
          Tag us in your festive moments to be featured on our official runway
          feed.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {galleryItems.map((item, index) => (
          <div
            className="relative aspect-[4/5] min-w-0 overflow-hidden rounded-2xl bg-[#f0f3ff] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
            key={item.image}
          >
            <Image
              src={item.image}
              alt={item.alt}
              width={512}
              height={512}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className={`absolute max-w-none ${item.position}`}
              priority={index < 2}
            />
          </div>
        ))}
      </div>
    </Container>
  );
}
