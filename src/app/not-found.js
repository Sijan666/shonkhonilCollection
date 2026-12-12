import Link from "next/link";
import Container from "@/components/ui/Container";
import inter from "@/components/ui/inter";

export default function NotFound() {
  return (
    <main
      className={`${inter} flex min-h-[78vh] items-center overflow-x-clip bg-[#091b36] py-24 text-white`}
    >
      <Container className="w-full">
        <section className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="text-[12px] font-semibold tracking-[0.3em] text-[#62d4ff]">
            SHONKHONIL ATELIER
          </span>
          <p className="mt-8 text-7xl font-semibold leading-none text-[#2796b4] sm:text-8xl">
            404
          </p>
          <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-5xl">
            This page is out of collection.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#d4deea] sm:text-base">
            The page may have moved. Return to the atelier or explore the latest
            collection of thoughtfully crafted pieces.
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 min-[380px]:w-auto min-[380px]:flex-row">
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2796b4] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1e829e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              href="/"
            >
              Return Home
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-6 text-sm font-semibold text-white transition-colors hover:border-[#62d4ff] hover:text-[#62d4ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              href="/shop"
            >
              Explore the Shop
            </Link>
          </div>
        </section>
      </Container>
    </main>
  );
}
