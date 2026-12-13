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
    iconColor: "text-white",
    ringClass:
      "border-transparent bg-[#25D366] hover:bg-[#20bd5a] shadow-[0_6px_18px_rgba(37,211,102,0.35)]",
  },
  {
    id: "messenger",
    label: "Messenger",
    sublabel: "Message on Facebook",
    href: "https://m.me/shonkhonil",
    external: true,
    icon: FaFacebookMessenger,
    iconColor: "text-white",
    ringClass:
      "border-transparent bg-[#0084FF] hover:bg-[#0073e6] shadow-[0_6px_18px_rgba(0,132,255,0.35)]",
  },
  {
    id: "call",
    label: "Direct Call",
    sublabel: "+880 1700-000000",
    href: "tel:+8801700000000",
    external: false,
    icon: FiPhoneCall,
    iconColor: "text-white",
    ringClass:
      "border-transparent bg-[#2896b4] hover:bg-[#217e98] shadow-[0_6px_18px_rgba(40,150,180,0.35)]",
  },
];

export default function FloatingContactWidget() {
  return (
    <aside
      aria-label="Direct contact options"
      className="fixed right-3 bottom-24 z-40 sm:right-5 sm:bottom-28"
    >
      <nav
        aria-label="Contact channels"
        className="flex flex-col items-center gap-2.5 sm:gap-3"
      >
        {CONTACT_CHANNELS.map((channel) => {
          const Icon = channel.icon;

          return (
            <a
              aria-label={`${channel.label} (${channel.sublabel})`}
              className={`flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2896b4] ${channel.ringClass}`}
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