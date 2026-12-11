import Link from "next/link";
import Container from "./Container";

export default function PageBanner({
  currentPage,
  eyebrow,
  title,
  subtitle,
}) {
  return (
    <section className="relative isolate overflow-hidden rounded-b-[28px] bg-[#091b36] pt-32 pb-14 text-white shadow-[0_4px_34.8px_rgba(0,0,0,0.58),0_24px_60px_-15px_rgba(9,27,54,0.18)] sm:pt-36 sm:pb-16 md:rounded-b-[36px] md:pt-40 md:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[#2796b4]/20 blur-3xl"
      />
      <Container className="!px-3.5 md:!px-4 lg:!px-0">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[14px] font-medium text-[#e2e8f0] md:text-[12px] md:text-[#cbd5e1]"
        >
          <Link className="transition-colors hover:text-[#62d4ff]" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#62d4ff]">{currentPage}</span>
        </nav>

        <div className="flex max-w-2xl flex-col gap-3.5">
          <span className="w-fit rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[13px] font-semibold tracking-[1px] text-[#62d4ff] uppercase backdrop-blur-md md:text-[11px]">
            {eyebrow}
          </span>
          <h1 className="break-words text-[28px] font-bold leading-[1.18] tracking-[-0.6px] text-white sm:text-[38px] lg:text-[44px]">
            {title}
          </h1>
          <p className="line-clamp-3 break-words text-[15px] leading-[24px] text-[#e2e8f0] md:line-clamp-2 md:text-[15px] md:leading-6 md:text-[#cbd5e1]">
            {subtitle}
          </p>
        </div>
      </Container>
    </section>
  );
}
