import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import inter from "../ui/inter";

function FooterIcon({ name, className = "size-4" }) {
  const commonProps = {
    "aria-hidden": true,
    className,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "facebook":
      return (
        <svg {...commonProps} fill="currentColor" stroke="none">
          <path d="M13.7 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.8v3h2.7v8h3.2Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...commonProps}>
          <rect height="16" rx="4" width="16" x="4" y="4" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M17.5 6.8h.01" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...commonProps}>
          <path d="M21 8.2a2.5 2.5 0 0 0-1.7-1.8C17.8 6 12 6 12 6s-5.8 0-7.3.4A2.5 2.5 0 0 0 3 8.2a26 26 0 0 0 0 7.6 2.5 2.5 0 0 0 1.7 1.8c1.5.4 7.3.4 7.3.4s5.8 0 7.3-.4a2.5 2.5 0 0 0 1.7-1.8 26 26 0 0 0 0-7.6Z" />
          <path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...commonProps} fill="currentColor" stroke="none">
          <path d="M14 3h3c.2 2.1 1.4 3.4 3.5 3.6v3.1a8.6 8.6 0 0 1-3.5-1v6.2a5.4 5.4 0 1 1-5.4-5.4c.5 0 1 .1 1.4.2v3.2a2.4 2.4 0 1 0 1.1 2V3Z" />
        </svg>
      );
    case "pin":
      return (
        <svg {...commonProps}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...commonProps}>
          <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...commonProps}>
          <rect height="15" rx="2" width="20" x="2" y="4.5" />
          <path d="m3 6 9 7 9-7" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
  }
}

const quickLinks = [
  ["Our Atelier Story", "/about"],
  ["Curated Runway", "/shop"],
  ["Editorial Journal", "/about"],
  ["Privilege Club Offers", "/offers"],
  ["Artisan Sustainability", "/about"],
];

const customerCareLinks = [
  ["Bespoke Fitting & Tailoring", "/contact"],
  ["Dhaka & Global Shipping", "/terms#shipping"],
  ["Returns & Exchanges", "/terms#shipping"],
  ["bKash, Nagad & Cards", "/contact#contact-faq-heading"],
  ["Track an Order", "/track-order"],
  ["Client FAQs", "/contact#contact-faq-heading"],
];

function FooterLinkGroup({ title, links }) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <h2 className="text-[18px] font-semibold leading-6 tracking-[0.9px] text-[#f9f9ff] uppercase">
        {title}
      </h2>
      <ul className="flex flex-col gap-1">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link
              className="text-[14px] leading-5 text-[#c0c7d4] transition-colors hover:text-white"
              href={href}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <footer
        className="flex w-full flex-col items-start border-t border-[#1e293b] bg-[#070d13] px-[16px] pt-[33px] pb-[64px] md:hidden"
        id="footer-mobile"
      >
        <div className="flex w-full flex-col items-start gap-[24px]">
          <div className="flex w-full flex-col items-start gap-[4px]">
            <div className="flex w-full items-center">
              <Image
                src="/images/logo.png"
                alt="Shonkhonil"
                width={64}
                height={36}
                className="h-[36.019px] w-[64px] shrink-0 object-cover"
              />
            </div>
            <p className="w-full break-words text-[11px] font-medium leading-[16px] text-[#cbd5e1]">
              Fashion that speaks for you
            </p>
            <p className="w-full break-words pt-[3.375px] text-[11px] font-light leading-[17.88px] text-[#94a3b8]">
              Handcrafted Bangladeshi heirloom weaves, bespoke jamdani
              silhouettes, and international haute couture tailoring engineered
              for discerning connoisseurs worldwide.
            </p>
            <div className="flex w-full items-center gap-[12px] pt-[7.99px]">
              {[
                ["Facebook", "facebook"],
                ["Instagram", "instagram"],
                ["YouTube", "youtube"],
                ["TikTok", "tiktok"],
              ].map(([label, icon]) => (
                <a
                  aria-label={label}
                  className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-[rgba(255,255,255,0.1)] text-white"
                  href={
                    icon === "instagram"
                      ? "https://www.instagram.com/shonkhonil_collection"
                      : `https://www.${icon}.com`
                  }
                  key={label}
                >
                  <FooterIcon
                    className={
                      icon === "instagram"
                        ? "size-[10.5px] shrink-0"
                        : "size-[12px] shrink-0"
                    }
                    name={icon}
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex w-full items-start justify-center gap-[16px] border-t border-[rgba(30,41,59,0.8)] pt-[17px]">
            <div className="flex min-w-0 flex-1 flex-col items-start gap-[8px]">
              <h2 className="w-full break-words text-[11px] font-semibold uppercase leading-[16px] tracking-[0.55px] text-white">
                QUICK LINKS
              </h2>
              <ul className="flex w-full flex-col items-start gap-[6px]">
                {quickLinks.map(([label, href]) => (
                  <li className="w-full" key={label}>
                    <a
                      className="block w-full break-words text-[11px] font-normal leading-[16px] text-[#94a3b8]"
                      href={href}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-start gap-[8px]">
              <h2 className="w-full break-words text-[11px] font-semibold uppercase leading-[16px] tracking-[0.55px] text-white">
                CUSTOMER CARE
              </h2>
              <ul className="flex w-full flex-col items-start gap-[6px]">
                {customerCareLinks.map(([label, href]) => (
                  <li className="w-full" key={label}>
                    <Link
                      className="block w-full break-words text-[11px] font-normal leading-[16px] text-[#94a3b8]"
                      href={href}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[6px] border-t border-[rgba(30,41,59,0.8)] pt-[17px]">
            <h2 className="w-full break-words text-[11px] font-semibold uppercase leading-[16px] tracking-[0.55px] text-white">
              CONTACT ATELIER
            </h2>
            <address className="flex w-full flex-col items-start gap-[6px] text-[11px] font-normal not-italic leading-[16px] text-[#94a3b8]">
              <p className="flex items-center gap-[8px]">
                <FooterIcon className="size-[12px] shrink-0 text-[#62d4ff]" name="pin" />
                <span className="break-words">Road 11, Banani, Dhaka-1213, Bangladesh</span>
              </p>
              <a className="flex items-center gap-[8px]" href="tel:+8801700000000">
                <FooterIcon className="size-[12px] shrink-0 text-[#62d4ff]" name="phone" />
                <span>+880 1700-000000</span>
              </a>
              <a
                className="flex items-center gap-[8px] break-all"
                href="mailto:concierge@shonkhonil.com"
              >
                <FooterIcon className="size-[12px] shrink-0 text-[#62d4ff]" name="mail" />
                <span>concierge@shonkhonil.com</span>
              </a>
              <p className="flex items-center gap-[8px]">
                <FooterIcon className="size-[12px] shrink-0 text-[#62d4ff]" name="clock" />
                <span>Sat - Thu: 10:00 AM - 9:00 PM</span>
              </p>
            </address>
          </div>

          <div className="flex w-full flex-col items-start gap-[8px] border-t border-[rgba(30,41,59,0.8)] pt-[17px]">
            <p className="w-full break-words text-[10px] font-normal leading-[16px] text-[#64748b]">
              © 2026 Shonkhonil Collection. All rights reserved.
            </p>
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-x-[12px] gap-y-1 text-[10px] font-normal leading-[16px] text-[#64748b]"
            >
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span aria-hidden="true">•</span>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <span aria-hidden="true">•</span>
              <Link href="/about">Artisan Heritage</Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <footer
        className={`${inter} hidden mt-[38px] bg-[#0b283b] pt-10 pb-6 md:block`}
        id="footer"
      >
        <Container className="!max-w-[1280px] !px-4 sm:!px-6 lg:!px-12">
          <div className="grid min-h-[232px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            <div className="flex min-w-0 flex-col items-start gap-4 sm:col-span-2 lg:pr-6">
              <Image
                src="/images/logo.png"
                alt="Shonkhonil"
                width={64}
                height={36}
                className="h-[36px] w-[64px] shrink-0 object-contain"
              />
            <p className="text-[24px] font-medium leading-8 text-[#d6e3ff]">
              Fashion that speaks for you
            </p>
            <p className="max-w-96 text-[14px] leading-5 text-[#c0c7d4]">
              Handcrafted Bangladeshi heirloom weaves, bespoke jamdani
              silhouettes, and international haute couture tailoring engineered
              for discerning connoisseurs worldwide.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                ["Facebook", "facebook"],
                ["Instagram", "instagram"],
                ["YouTube", "youtube"],
                ["TikTok", "tiktok"],
              ].map(([label, icon]) => (
                <a
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full bg-[#20314d] text-[#f9f9ff] transition-colors hover:bg-[#2796b4]"
                  href={
                    icon === "instagram"
                      ? "https://www.instagram.com/shonkhonil_collection"
                      : `https://www.${icon}.com`
                  }
                  key={label}
                >
                  <FooterIcon
                    className={icon === "tiktok" ? "size-[13px]" : "size-[14px]"}
                    name={icon}
                  />
                </a>
              ))}
            </div>
          </div>

          <FooterLinkGroup title="Quick Links" links={quickLinks} />
          <FooterLinkGroup
            title="Customer Care"
            links={customerCareLinks}
          />

          <div className="flex min-w-0 flex-col items-start gap-2">
            <h2 className="text-[18px] font-semibold leading-6 tracking-[0.9px] text-[#f9f9ff] uppercase">
              Contact Atelier
            </h2>
            <address className="flex flex-col gap-2 text-[14px] leading-5 text-[#c0c7d4] not-italic">
              <p className="flex items-start gap-1">
                <FooterIcon className="mt-0.5 size-3 shrink-0 text-[#62d4ff]" name="pin" />
                <span>Road 11, Banani, Dhaka-1213, Bangladesh</span>
              </p>
              <a className="flex items-center gap-1" href="tel:+8801700000000">
                <FooterIcon className="size-[13.5px] shrink-0 text-[#62d4ff]" name="phone" />
                +880 1700-000000
              </a>
              <a
                className="flex items-center gap-1 break-all"
                href="mailto:concierge@shonkhonil.com"
              >
                <FooterIcon className="size-[15px] shrink-0 text-[#62d4ff]" name="mail" />
                concierge@shonkhonil.com
              </a>
              <p className="flex items-start gap-1">
                <FooterIcon className="mt-0.5 size-[15px] shrink-0 text-[#62d4ff]" name="clock" />
                <span>Sat – Thu: 10:00 AM – 9:00 PM</span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[rgba(32,49,77,0.6)] pt-[17px] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] leading-5 text-[#717783]">
            © 2026 Shonkhonil Collection. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-4 gap-y-2 text-[14px] leading-5 text-[#717783]"
          >
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/about">Artisan Heritage</Link>
          </nav>
        </div>
        </Container>
      </footer>
    </>
  );
}
