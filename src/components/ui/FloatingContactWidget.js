import { FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

const CONTACT_CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    sublabel: "Chat on WhatsApp",
    href: "https://wa.me/8801700000000",
    external: true,
    icon: FaWhatsapp,
    iconColor: "text-[#25D366]",
    ringClass:
      "border-[#25D366] shadow-[0_0_16px_rgba(37,211,102,0.18)]",
  },
  {
    id: "messenger",
    label: "Messenger",
    sublabel: "Message on Facebook",
    href: "https://m.me/shonkhonil",
    external: true,
    icon: FaFacebookMessenger,
    iconColor: "text-[#0084FF]",
    ringClass:
      "border-[#0084FF] shadow-[0_0_16px_rgba(0,132,255,0.18)]",
  },
  {
    id: "call",
    label: "Direct Call",
    sublabel: "+880 1700-000000",
    href: "tel:+8801700000000",
    external: false,
    icon: FiPhoneCall,
    iconColor: "text-[#2896b4]",
    ringClass:
      "border-[#2896b4] shadow-[0_0_16px_rgba(40,150,180,0.18)]",
  },
];

export default function FloatingContactWidget() {
  return (
    <aside
      aria-label="Direct contact options"
      className="fixed right-3 bottom-24 z-40 bg-transparent sm:right-5 sm:bottom-28"
    >
      <nav
        aria-label="Contact channels"
        className="flex flex-col items-center gap-2.5 bg-transparent sm:gap-3"
      >
        {CONTACT_CHANNELS.map((channel) => {
          const Icon = channel.icon;

          return (
            <a
              aria-label={`${channel.label} (${channel.sublabel})`}
              className={`flex size-11 cursor-pointer items-center justify-center rounded-full border bg-transparent backdrop-blur-[2px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2896b4] ${channel.ringClass}`}
              href={channel.href}
              key={channel.id}
              rel={channel.external ? "noopener noreferrer" : undefined}
              target={channel.external ? "_blank" : undefined}
              title={`${channel.label} · ${channel.sublabel}`}
            >
              <Icon
                aria-hidden="true"
                className={`size-5 ${channel.iconColor}`}
              />
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
