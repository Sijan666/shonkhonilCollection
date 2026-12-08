"use client";

import { useRouter } from "next/navigation";
import { signOutUser } from "@/components/auth/authStorage";

const profileTabs = [
  { id: "details", label: "Profile Details", icon: "person" },
  { id: "orders", label: "Order History", icon: "orders" },
  { id: "addresses", label: "Saved Addresses", icon: "pin" },
  { id: "security", label: "Security & Password", icon: "lock" },
];

export default function ProfileSidebar({
  profile,
  activeTab,
  onTabChange,
}) {
  const router = useRouter();
  const fullName = profile.fullName || "";
  const initials = fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  function handleSignOut() {
    signOutUser();
    router.replace("/login");
  }

  return (
    <aside className="min-w-0 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:p-5 xl:sticky xl:top-28 xl:self-start">
      <div className="flex min-w-0 items-center gap-3 border-b border-[#edf1f5] pb-5">
        <div
          aria-hidden="true"
          className="flex size-14 shrink-0 items-center justify-center rounded-full border border-[#d6e9ef] bg-[#eff8fb] text-[17px] font-semibold tracking-wide text-[#091b36]"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="break-words text-[15px] font-semibold text-[#091b36]">
            {fullName}
          </p>
          <div className="mt-0.5 flex min-w-0 flex-col gap-0.5 text-[11px] leading-4 text-[#64748b]">
            {profile.email && <p className="break-all">{profile.email}</p>}
            {profile.phone && <p className="break-all">{profile.phone}</p>}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#f8fafc] px-3 py-2.5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#64748b] uppercase">
            Membership
          </p>
          <p className="mt-0.5 text-[12px] font-semibold text-[#091b36]">
            Atelier Member
          </p>
        </div>
        <span aria-hidden="true" className="text-[#2796b4]">
          ✦
        </span>
      </div>

      <nav aria-label="Profile sections" className="mt-4">
        <ul className="grid grid-cols-2 gap-2 xl:grid-cols-1">
          {profileTabs.map((tab) => (
            <li className="min-w-0" key={tab.id}>
              <button
                aria-current={activeTab === tab.id ? "page" : undefined}
                className={`flex min-h-11 w-full min-w-0 items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[11px] font-medium leading-4 transition-colors sm:gap-3 sm:px-3 sm:text-[12px] ${
                  activeTab === tab.id
                    ? "bg-[#091b36] text-white"
                    : "text-[#475569] hover:bg-[#f0f6f8] hover:text-[#091b36]"
                }`}
                onClick={() => onTabChange(tab.id)}
                type="button"
              >
                <TabIcon name={tab.icon} />
                <span className="min-w-0 break-words">{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <button
        className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#e2e8f0] px-3 py-2 text-[12px] font-semibold text-[#475569] transition-colors hover:border-[#cbd5e1] hover:bg-[#f8fafc] hover:text-[#091b36] xl:justify-start"
        onClick={handleSignOut}
        type="button"
      >
        <TabIcon name="logout" />
        Sign Out
      </button>
    </aside>
  );
}

function TabIcon({ name }) {
  const iconPaths = {
    person: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.8-3.2 3.2-4.8 7-4.8s6.2 1.6 7 4.8" />
      </>
    ),
    orders: (
      <>
        <path d="M5 5.5h14v15H5z" />
        <path d="M8 9h8M8 12.5h8M8 16h5" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    lock: (
      <>
        <rect height="10" rx="2" width="14" x="5" y="10" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
      </>
    ),
    logout: (
      <>
        <path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="size-[17px] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}
