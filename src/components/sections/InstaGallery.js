import Image from "next/image";
import Container from "../ui/Container";
import inter from "../ui/inter";

const galleryItems = [
  {
    image: "/images/sections/insta-1.png",
    alt: "Shonkhonil runway showcase look 1",
    position: "left-[-64.69%] top-0 h-full w-[229.38%]",
  },
  {
    image: "/images/sections/insta-2.png",
    alt: "Shonkhonil runway showcase look 2",
    position: "left-[-64.69%] top-0 h-full w-[229.38%]",
  },
  {
    image: "/images/sections/insta-3.png",
    alt: "Shonkhonil runway showcase look 3",
    position: "left-[-61.89%] top-0 h-full w-[223.77%]",
  },
  {
    image: "/images/sections/insta-4.png",
    alt: "Shonkhonil runway showcase look 4",
    position: "left-[-61.88%] top-0 h-full w-[223.77%]",
  },
  {
    image: "/images/sections/insta-5.png",
    alt: "Shonkhonil runway showcase look 5",
    position: "left-[-61.89%] top-0 h-full w-[223.77%]",
  },
];

export default function InstaGallery() {
  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="flex w-full flex-col items-start gap-[12px] bg-[#f8fafc] px-[14px] py-[24px] md:hidden"
        id="instagram-gallery-mobile"
      >
        <header className="flex w-full flex-col items-start gap-1">
          <h2 className="w-full break-words text-center text-[18px] font-bold leading-[24px] text-[#05080f]">
            Follow Our Style @shonkhonil_collection
          </h2>
          <p className="w-full break-words text-center text-[14px] font-normal leading-[20px] text-[#05080f]">
            Tag us in your festive moments to be featured on our official runway
            feed.
          </p>
        </header>

        <div className="grid w-full grid-cols-3 gap-[6px] overflow-hidden rounded-[12px]">
          {[...galleryItems, galleryItems[0]].map((item, index) => (
            <div
              className="relative aspect-square min-w-0 overflow-hidden bg-[#e2e8f0]"
              key={`${item.image}-${index}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 33vw, 20vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0`}
        id="instagram-gallery"
      >
      <header className="mb-4">
        <h2 className="break-words text-[clamp(24px,3.3vw,40px)] font-semibold leading-[1.2] text-[#091b36]">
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
    </>
  );
}
