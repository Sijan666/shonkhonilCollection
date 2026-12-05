import Link from "next/link";
import Container from "@/components/ui/Container";
import inter from "@/components/ui/inter";

export default function ProductNotFound() {
  return (
    <main
      className={`${inter} min-h-[75vh] overflow-x-clip bg-[#fdfdfd] pb-16`}
    >
      <section className="relative isolate overflow-hidden rounded-b-[28px] bg-[#091b36] pt-[124px] pb-7 text-white shadow-[0_12px_32px_rgba(9,27,54,0.16)] md:rounded-b-[36px] md:pt-[104px] md:pb-8 xl:pt-[124px]">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[12px] font-medium text-[#cbd5e1]"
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
            <span className="text-[#62d4ff]">Design Not Found</span>
          </nav>
        </Container>
      </section>

      <Container className="mt-10 !px-3.5 md:!px-4 lg:!px-0">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-[#e2e8f0] bg-white px-6 py-12 text-center shadow-[0_14px_34px_-14px_rgba(9,27,54,0.1)]">
          <span className="rounded-full bg-[#f0f3ff] px-3.5 py-1 text-[11px] font-bold tracking-[0.8px] text-[#2796b4] uppercase">
            Atelier Archive
          </span>
          <h1 className="mt-3 text-[24px] font-bold leading-tight text-[#091b36] sm:text-[30px]">
            This Couture Piece Was Not Found
          </h1>
          <p className="mt-2.5 text-[13px] leading-6 text-[#404752] sm:text-[14px]">
            The design you are looking for may have moved to our seasonal archive
            or sold out. Explore our latest handloom and festive collections.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#2796b4] px-6 text-[13px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(39,150,180,0.5)] transition-colors hover:bg-[#1f809b]"
              href="/shop"
            >
              Browse All Collections
            </Link>
            <Link
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#c3c3c3] bg-white px-6 text-[13px] font-semibold text-[#091b36] transition-colors hover:border-[#2796b4] hover:text-[#2796b4]"
              href="/"
            >
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
