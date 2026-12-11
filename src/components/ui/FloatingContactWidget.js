"use client";

import { useEffect, useRef, useState } from "react";
import { FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";
import { FiMessageCircle, FiPhoneCall, FiX } from "react-icons/fi";

const CONTACT_CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    sublabel: "Chat on WhatsApp",
    href: "https://wa.me/8801700000000",
    external: true,
    icon: FaWhatsapp,
    badgeBg: "bg-[#25D366]/15",
    iconColor: "text-[#25D366]",
    hoverBorder: "hover:border-[#25D366]/50",
  },
  {
    id: "messenger",
    label: "Messenger",
    sublabel: "Message on Facebook",
    href: "https://m.me/shonkhonil",
    external: true,
    icon: FaFacebookMessenger,
    badgeBg: "bg-[#0084FF]/15",
    iconColor: "text-[#0084FF]",
    hoverBorder: "hover:border-[#0084FF]/50",
  },
  {
    id: "call",
    label: "Direct Call",
    sublabel: "+880 1700-000000",
    href: "tel:+8801700000000",
    external: false,
    icon: FiPhoneCall,
    badgeBg: "bg-[#2796b4]/20",
    iconColor: "text-[#2796b4]",
    hoverBorder: "hover:border-[#2796b4]/60",
  },
];

export default function FloatingContactWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <aside
      aria-label="Direct contact options"
      className="fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6"
      ref={containerRef}
    >
      {/* Mobile (< 640px): Expandable toggle button so product cards stay unobstructed */}
      <div className="relative flex flex-col items-end sm:hidden">
        {isOpen && (
          <nav
            aria-label="Contact channels"
            className="mb-3 flex w-56 max-w-[calc(100vw-2rem)] flex-col gap-1.5 rounded-2xl border border-white/15 bg-[#091b36]/90 p-2 text-white shadow-[0_14px_36px_rgba(9,27,54,0.35)] backdrop-blur-xl"
          >
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = channel.icon;

              return (
                <a
                  className={`flex items-center gap-3 rounded-xl border border-transparent px-2.5 py-2 transition-colors duration-200 hover:bg-white/10 ${channel.hoverBorder}`}
                  href={channel.href}
                  key={channel.id}
                  onClick={() => setIsOpen(false)}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  target={channel.external ? "_blank" : undefined}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${channel.badgeBg}`}
                  >
                    <Icon
                      aria-hidden="true"
                      className={`size-[18px] ${channel.iconColor}`}
                    />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[13px] font-semibold leading-tight text-white">
                      {channel.label}
                    </span>
                    <span className="truncate text-[11px] leading-tight text-white/70">
                      {channel.sublabel}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>
        )}

        <button
          aria-expanded={isOpen}
          aria-label={
            isOpen ? "Close direct contact menu" : "Open direct contact menu"
          }
          className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-[#091b36]/90 text-white shadow-[0_10px_28px_rgba(9,27,54,0.35)] backdrop-blur-xl transition-colors duration-200 hover:border-[#2796b4]/60 hover:bg-[#091b36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4]"
          onClick={() => setIsOpen((prev) => !prev)}
          type="button"
        >
          {isOpen ? (
            <FiX aria-hidden="true" className="size-5 text-white" />
          ) : (
            <FiMessageCircle
              aria-hidden="true"
              className="size-5 text-[#2796b4]"
            />
          )}
        </button>
      </div>

      {/* Tablet & Desktop (>= 640px): Sleek vertical frosted-glass pill dock */}
      <nav
        aria-label="Contact channels"
        className="hidden flex-col items-center gap-2 rounded-full border border-white/15 bg-[#091b36]/90 p-2 shadow-[0_14px_36px_rgba(9,27,54,0.3)] backdrop-blur-xl sm:flex"
      >
        {CONTACT_CHANNELS.map((channel) => {
          const Icon = channel.icon;

          return (
            <div className="group relative flex items-center" key={channel.id}>
              <span
                className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg border border-white/15 bg-[#091b36]/95 px-3 py-1.5 text-[12px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                role="tooltip"
              >
                {channel.label} · {channel.sublabel}
              </span>

              <a
                aria-label={`${channel.label} (${channel.sublabel})`}
                className={`flex size-10 items-center justify-center rounded-full border border-transparent transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4] ${channel.badgeBg} ${channel.hoverBorder}`}
                href={channel.href}
                rel={channel.external ? "noopener noreferrer" : undefined}
                target={channel.external ? "_blank" : undefined}
              >
                <Icon
                  aria-hidden="true"
                  className={`size-[18px] ${channel.iconColor}`}
                />
              </a>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
