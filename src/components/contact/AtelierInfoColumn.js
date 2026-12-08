const DIRECT_CARDS = [
  {
    id: "address",
    label: "Flagship Atelier & Showroom",
    value: "Road 11, Banani, Dhaka-1213, Bangladesh",
    note: "Private bridal viewings & bespoke fittings by appointment",
    icon: "pin",
  },
  {
    id: "phone",
    label: "Direct Phone & WhatsApp Support",
    value: "+880 1700-000000",
    href: "tel:+8801700000000",
    secondaryLabel: "Chat on WhatsApp",
    secondaryHref: "https://wa.me/8801700000000",
    note: "Instant sizing help & order tracking",
    icon: "phone",
  },
  {
    id: "email",
    label: "Email Concierge",
    value: "concierge@shonkhonil.com",
    href: "mailto:concierge@shonkhonil.com",
    note: "Bespoke commissions, press & wholesale inquiries",
    icon: "mail",
  },
  {
    id: "hours",
    label: "Atelier Opening Hours",
    value: "Sat – Thu: 10:00 AM – 9:00 PM",
    note: "Fridays open exclusively for scheduled bridal consultations",
    icon: "clock",
  },
];

const SOCIAL_CHANNELS = [
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com" },
  {
    label: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/shonkhonil_collection",
  },
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com" },
  { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com" },
];

function ContactIcon({ name, className = "size-5 shrink-0" }) {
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
    case "clock":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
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
    default:
      return null;
  }
}

export default function AtelierInfoColumn() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
        {DIRECT_CARDS.map((card) => (
          <div
            className="flex min-w-0 items-start gap-3.5 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_6px_20px_rgba(9,27,54,0.04)] transition-colors hover:border-[#2796b4]/40 sm:p-5"
            key={card.id}
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#091b36] text-[#62d4ff]">
              <ContactIcon className="size-[18px] shrink-0" name={card.icon} />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[0.8px] text-[#2796b4] uppercase">
                {card.label}
              </span>
              {card.href ? (
                <a
                  className="break-all text-[14px] font-semibold leading-5 text-[#091b36] transition-colors hover:text-[#2796b4] sm:text-[15px]"
                  href={card.href}
                >
                  {card.value}
                </a>
              ) : (
                <p className="break-words text-[14px] font-semibold leading-5 text-[#091b36] sm:text-[15px]">
                  {card.value}
                </p>
              )}
              <p className="break-words text-[12px] leading-5 text-[#64748b]">
                {card.note}
              </p>
              {card.secondaryHref && (
                <a
                  className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#e6f7fc] px-3 py-1 text-[11px] font-semibold text-[#0f5b78] transition-colors hover:bg-[#d2f0fa]"
                  href={card.secondaryHref}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>{card.secondaryLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Styled Dhaka Boutique Location / Map Preview Card */}
      <div className="relative isolate overflow-hidden rounded-[22px] border border-[#091b36]/10 bg-[#091b36] p-5 text-white shadow-[0_12px_30px_rgba(9,27,54,0.14)] sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(98,212,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(98,212,255,0.22) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 size-44 rounded-full bg-[#01c0fb]/20 blur-2xl"
        />

        <div className="relative flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="w-fit rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.9px] text-[#62d4ff] uppercase">
                Dhaka Flagship
              </span>
              <h3 className="break-words text-[18px] font-bold leading-snug text-white">
                Banani Road 11 Atelier
              </h3>
            </div>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#62d4ff]/40 bg-[#2796b4]/25 text-[#62d4ff]">
              <ContactIcon className="size-5 shrink-0" name="pin" />
            </div>
          </div>

          <p className="break-words text-[13px] leading-5 text-[#cbd5e1]">
            Road 11, Banani, Dhaka-1213, Bangladesh — experience our heirloom
            Jamdani weaves and private bridal lounge in person.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5">
            <a
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#091b36] transition-colors hover:bg-[#e6f7fc]"
              href="https://maps.google.com/?q=Road+11+Banani+Dhaka+1213+Bangladesh"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Get Directions</span>
              <span aria-hidden="true">↗</span>
            </a>

            <div className="flex items-center gap-2">
              {SOCIAL_CHANNELS.map((social) => (
                <a
                  aria-label={social.label}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#2796b4]"
                  href={social.href}
                  key={social.label}
                >
                  <ContactIcon className="size-3.5 shrink-0" name={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
