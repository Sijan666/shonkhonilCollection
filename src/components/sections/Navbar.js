"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "../ui/Button";

const links = [
  ["Home", "#hero"],
  ["Shop", "#shop"],
  ["New Arrivals", "#new-arrivals"],
  ["Offers", "#offers"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

function SearchField({ className = "" }) {
  return (
    <label
      className={`flex h-10 items-center gap-2 rounded-full bg-[#f0f3ff] px-4 ${className}`}
    >
      <Image
        src="/images/search.svg"
        alt=""
        width={18}
        height={14}
        className="h-[13.5px] w-[17.5px] shrink-0"
      />
      <input
        aria-label="Search"
        className="min-w-0 flex-1 bg-transparent text-sm text-[#252525] outline-none placeholder:text-[#717783]"
        placeholder="Search haute couture..."
        type="search"
      />
    </label>
  );
}

function IconAction({
  label,
  src,
  count,
  badgeClass = "",
  iconWidth = 20,
  iconHeight = 20,
  onClick,
}) {
  return (
    <button
      aria-label={label}
      className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      onClick={onClick}
      type="button"
    >
      <Image
        src={src}
        alt=""
        width={iconWidth}
        height={iconHeight}
        className="h-auto w-auto"
      />
      {count && (
        <span
          className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10.4px] leading-[10.4px] text-white ${badgeClass}`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function NavigationLinks({ onNavigate, mobile = false }) {
  return (
    <div
      className={
        mobile
          ? "flex flex-col gap-1"
          : "hidden shrink-0 items-center gap-2 xl:flex"
      }
    >
      {links.map(([label, href], index) => (
        <Link
          className={
            index === 0
              ? "rounded-full bg-[linear-gradient(109.65deg,#2796b4_11.68%,#01c0fb_95.23%)] px-4 py-1.5 text-sm font-semibold leading-[22px] text-white shadow-[0_4px_7px_rgba(8,120,209,0.25)]"
              : mobile
                ? "rounded-lg px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
                : "whitespace-nowrap rounded-full px-2 py-1 text-sm font-semibold leading-5 text-white hover:bg-white/10"
          }
          href={href}
          key={label}
          onClick={onNavigate}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className="absolute left-3 right-3 top-3 z-30 flex h-16 items-center rounded-2xl border border-white/10 bg-white/[0.11] px-2.5 shadow-[0_10px_35px_-10px_rgba(9,27,54,0.08)] backdrop-blur-[40px] sm:left-4 sm:right-4 sm:top-5 sm:px-4 xl:left-0 xl:right-0 xl:top-[30px] xl:h-20"
    >
      <div className="hidden w-full items-center justify-center xl:flex">
        <div className="flex items-center gap-[41px]">
          <Link aria-label="ShonkHonil home" className="shrink-0" href="#hero">
            <Image
              src="/images/logo.png"
              alt="ShonkHonil"
              width={102}
              height={57}
              priority
            />
          </Link>

          <NavigationLinks />

          <div className="flex w-[425px] shrink-0 items-center gap-2">
            <SearchField className="w-[225px] shrink-0" />
            <IconAction
              label="Wishlist, 2 items"
              src="/images/wishlist.svg"
              iconHeight={18}
              count="2"
              badgeClass="bg-[#5d4dbd]"
            />
            <IconAction
              label="Shopping cart, 3 items"
              src="/images/cart.svg"
              iconWidth={16}
              iconHeight={20}
              count="3"
              badgeClass="bg-[#005fa8]"
            />
            <span aria-hidden="true" className="h-6 w-px shrink-0 bg-[#c0c7d4]" />
            <IconAction label="Profile" src="/images/profile.svg" />
            <Link
              className="flex h-8 shrink-0 items-center justify-center rounded-full bg-[#252525] px-4 text-sm font-semibold leading-5 text-white shadow-[0_4px_8px_rgba(9,27,54,0.12)]"
              href="#login"
            >
              Login
            </Link>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center xl:hidden">
        <Link
          aria-label="ShonkHonil home"
          className="shrink-0"
          href="#hero"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="ShonkHonil"
            width={102}
            height={57}
            className="h-auto w-16 sm:w-[84px]"
            priority
          />
        </Link>

        <div className="ml-auto flex shrink-0 items-center gap-0.5">
          <IconAction
            label="Search"
            src="/images/search.svg"
            iconWidth={18}
            iconHeight={14}
            onClick={() => setMenuOpen(true)}
          />
          <IconAction
            label="Wishlist, 2 items"
            src="/images/wishlist.svg"
            iconHeight={18}
            count="2"
            badgeClass="bg-[#5d4dbd]"
          />
          <IconAction
            label="Shopping cart, 3 items"
            src="/images/cart.svg"
            iconWidth={16}
            iconHeight={20}
            count="3"
            badgeClass="bg-[#005fa8]"
          />
          <IconAction label="Profile" src="/images/profile.svg" />
          <Button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="!h-7 !w-7 !rounded-full !border-0 !bg-transparent !p-1 !text-white hover:!bg-white/10"
            onClick={() => setMenuOpen((open) => !open)}
            size="sm"
            variant="glass"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="absolute left-0 right-0 top-full mt-2 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0b2037]/95 p-3 shadow-xl backdrop-blur-[40px] xl:hidden"
          id="mobile-navigation"
        >
          <NavigationLinks mobile onNavigate={() => setMenuOpen(false)} />
          <SearchField className="w-full" />
          <Link
            className="rounded-full bg-[#252525] px-4 py-2 text-center text-sm font-semibold text-white"
            href="#login"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
