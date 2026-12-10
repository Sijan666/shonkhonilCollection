"use client";

import { useRouter } from "next/navigation";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FiLock, FiLogOut, FiPackage, FiUser } from "react-icons/fi";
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
  const icons = {
    person: FiUser,
    orders: FiPackage,
    pin: FaMapMarkerAlt,
    lock: FiLock,
    logout: FiLogOut,
  };
  const Icon = icons[name];

  return Icon ? (
    <Icon aria-hidden="true" className="size-[17px] shrink-0" />
  ) : null;
}
