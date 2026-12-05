import Button from "../ui/Button";
import Container from "../ui/Container";
import inter from "../ui/inter";

function NewsletterIcon({ type }) {
  if (type === "mail") {
    return (
      <svg
        aria-hidden="true"
        className="size-[15px] shrink-0"
        fill="none"
        viewBox="0 0 20 16"
      >
        <path
          d="M2 2h16v12H2zM2.5 3l7.5 6 7.5-6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="size-3 shrink-0"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="M2 8h11m0 0L8 3m5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function NewsletterSection() {
  return (
    <Container
      as="section"
      className={`${inter} pt-2 !px-3 sm:!px-4 lg:!px-0`}
      id="newsletter"
    >
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[#183a4f] px-4 py-10 shadow-[0_20px_45px_rgba(9,27,54,0.18)] sm:rounded-[40px] sm:px-8 lg:px-[208px]">
        <div className="pointer-events-none absolute right-[-80px] bottom-[-80px] size-[320px] rounded-full bg-[rgba(8,120,209,0.2)] blur-[90px]" />
        <div className="pointer-events-none absolute top-[-80px] left-[-80px] size-[320px] rounded-full bg-[rgba(0,140,255,0.2)] blur-[90px]" />

        <div className="relative mx-auto flex w-full max-w-[768px] flex-col items-center gap-4 pt-0.5">
          <span className="rounded-full bg-[rgba(255,255,255,0.1)] px-4 py-1 text-center text-[12px] font-bold leading-4 tracking-[1.2px] text-[#62d4ff] uppercase backdrop-blur-[12px]">
            Private Client Society
          </span>

          <div className="flex w-full flex-col items-center gap-1">
            <h2 className="text-center text-[clamp(28px,3.3vw,40px)] font-bold leading-[1.2] text-[#f9f9ff]">
              Stay in the Style Loop
            </h2>
            <p className="max-w-[576px] text-center text-[16px] leading-6 text-[#c0c7d4]">
              Get exclusive VIP previews, seasonal lookbooks, and early access
              discount codes delivered directly to your inbox.
            </p>
          </div>

          <div className="flex w-full max-w-[512px] flex-col items-stretch justify-center gap-3 pt-1 sm:flex-row sm:items-center sm:gap-5">
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Email address</span>
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#c0c7d4]">
                <NewsletterIcon type="mail" />
              </span>
              <input
                autoComplete="email"
                className="h-[52px] w-full rounded-full bg-[rgba(255,255,255,0.1)] py-4 pr-4 pl-11 text-[14px] leading-5 text-white placeholder:text-[#d6e3ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#62d4ff] backdrop-blur-[12px]"
                placeholder="Enter your email address..."
                type="email"
              />
            </label>

            <Button
              variant="primary"
              size="lg"
              className="!h-auto !w-full !rounded-full !bg-gradient-to-r !from-[#0878d1] !to-[#62d4ff] !px-6 !py-4 !text-[18px] !font-semibold !leading-6 !text-white !shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] sm:!w-auto"
            >
              Subscribe
              <NewsletterIcon type="arrow" />
            </Button>
          </div>

          <div aria-hidden="true" className="h-4 w-full" />
        </div>
      </div>
    </Container>
  );
}
