"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "../ui/Container";
import inter from "../ui/inter";
import ProductDetailsTabs from "./ProductDetailsTabs";
import ProductGallery from "./ProductGallery";
import ProductPurchaseInfo from "./ProductPurchaseInfo";
import RelatedProducts from "./RelatedProducts";

export default function ProductDetailView({
  product,
  gallery,
  details,
  relatedProducts,
}) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <main
      className={`${inter} min-h-screen overflow-x-clip bg-[#fdfdfd] pb-14`}
    >
      {/* Top Navbar Backdrop & Breadcrumb Header */}
      <section className="relative isolate overflow-hidden rounded-b-[28px] bg-[#091b36] pt-[124px] pb-6 text-white shadow-[0_12px_32px_rgba(9,27,54,0.16)] md:rounded-b-[36px] md:pt-[104px] md:pb-8 xl:pt-[124px]">
        <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#2796b4]/20 blur-3xl" />
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#cbd5e1]"
          >
            <Link className="transition-colors hover:text-[#62d4ff]" href="/">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              className="transition-colors hover:text-[#62d4ff]"
              href="/shop"
            >
              Shop
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              className="transition-colors hover:text-[#62d4ff]"
              href="/shop"
            >
              {product.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-[#62d4ff]">{product.title}</span>
          </nav>
        </Container>
      </section>

      {/* Main Product Showcase & Details */}
      <Container className="mt-6 flex flex-col gap-10 !px-3.5 sm:mt-8 md:gap-14 md:!px-4 lg:!px-0">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <ProductGallery
              gallery={gallery}
              isWishlisted={isWishlisted}
              onToggleWishlist={() => setIsWishlisted((prev) => !prev)}
              product={product}
            />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <ProductPurchaseInfo product={product} />
          </div>
        </div>

        <ProductDetailsTabs details={details} product={product} />

        <RelatedProducts products={relatedProducts} />
      </Container>
    </main>
  );
}
