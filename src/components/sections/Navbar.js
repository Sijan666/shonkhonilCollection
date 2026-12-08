"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

function WishlistAction({ mobile = false, onNavigate }) {
  const { wishlistCount, mounted } = useWishlist();

  return (
    <Link
      aria-label={mounted && wishlistCount > 0 ? `Wishlist, ${wishlistCount} saved pieces` : "Wishlist"}
      className={`relative flex size-8 shrink-0 items-center justify-center rounded-full text-white transition-colors ${
        mobile ? "hover:bg-white/10" : "hover:bg-white/15"
      }`}
      href="/wishlist"
      onClick={onNavigate}
    >
      <svg
        aria-hidden="true"
        className="size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        <path d="M20.8 8.7c0 4.2-8.8 10.1-8.8 10.1S3.2 12.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" />
      </svg>
      {mounted && wishlistCount > 0 && (
        <span className="absolute -right-1 -top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#2796b4] px-1 text-[9px] font-bold leading-none text-white ring-2 ring-[#091b36]">
          {wishlistCount > 99 ? "99+" : wishlistCount}
        </span>
      )}
    </Link>
  );
}

function CartAction({ mobile = false, onNavigate }) {
  const { totalItems, mounted } = useCart();

  return (
    <Link
      aria-label={mounted && totalItems > 0 ? `Shopping cart, ${totalItems} items` : "Shopping cart"}
      className={`relative flex size-8 shrink-0 items-center justify-center rounded-full text-white transition-colors ${
        mobile ? "bg-[#0d6970] hover:bg-[#0f7b83]" : "hover:bg-white/15"
      }`}
      href="/cart"
      onClick={onNavigate}
    >
      <Image
        src="/images/cart.svg"
        alt=""
        width={mobile ? 10 : 16}
        height={mobile ? 12 : 20}
        className="h-auto w-auto"
      />
      {mounted && totalItems > 0 && (
        <span className="absolute -right-1 -top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#2796b4] px-1 text-[9px] font-bold leading-none text-white ring-2 ring-[#091b36]">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </Link>
  );
}

const links = [
  ["Home", "/"],
  ["Shop", "/shop"],
  ["New Arrivals", "/new-arrivals"],
  ["Offers", "/offers"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

function SearchField({ className = "", scrolled = false, onSearch }) {
  const [query, setQuery] = useState("");
  return (
    <form
      className={`flex h-10 items-center gap-2 rounded-full px-4 transition-colors ${
        scrolled
          ? "border border-white/15 bg-white/10 focus-within:border-[#01c0fb]/60 focus-within:bg-white/15"
          : "bg-[#f0f3ff]"
      } ${className}`}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <Image
        src="/images/search.svg"
        alt=""
        width={18}
        height={14}
        className={`h-[13.5px] w-[17.5px] shrink-0 transition-[filter] duration-300 ${
          scrolled ? "brightness-0 invert" : ""
        }`}
        style={{ width: "auto", height: "auto" }}
      />
      <input
        aria-label="Search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
        }}
        className={`min-w-0 flex-1 bg-transparent text-sm outline-none ${
          scrolled
            ? "text-white placeholder:text-white/60"
            : "text-[#252525] placeholder:text-[#717783]"
        }`}
        placeholder="Search haute couture..."
        type="search"
      />
    </form>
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
      className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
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
  const pathname = usePathname();

  return (
    <div
      className={
        mobile
          ? "flex flex-col gap-1"
          : "hidden shrink-0 items-center gap-1.5 xl:flex"
      }
    >
      {links.map(([label, href]) => {
        const isActive =
          (href === "/shop" && pathname.startsWith("/shop")) ||
          (href === "/new-arrivals" && pathname === "/new-arrivals") ||
          (href === "/offers" && pathname === "/offers") ||
          (href === "/about" && pathname === "/about") ||
          (href === "/contact" && pathname === "/contact") ||
          (href === "/" &&
            !pathname.startsWith("/shop") &&
            pathname !== "/new-arrivals" &&
            pathname !== "/offers" &&
            pathname !== "/about" &&
            pathname !== "/contact");
        return (
          <Link
            className={
              isActive
                ? "rounded-full bg-[linear-gradient(109.65deg,#2796b4_11.68%,#01c0fb_95.23%)] px-4 py-1.5 text-sm font-semibold leading-[22px] text-white shadow-[0_4px_7px_rgba(8,120,209,0.25)]"
                : mobile
                  ? "rounded-lg px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
                  : "whitespace-nowrap rounded-full px-2 py-1 text-sm font-semibold leading-5 text-white/90 transition-colors hover:bg-white/15 hover:text-white"
            }
            href={href}
            key={label}
            onClick={onNavigate}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hasAccount, setHasAccount] = useState(false);
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const pathname = usePathname();

  const submitSearch = (query) => {
    const value = query.trim();
    if (value) {
      setMenuOpen(false);
      router.push(`/shop?search=${encodeURIComponent(value)}`);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll =
        window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(currentScroll > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Close the drawer after route navigation.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncAccountState = () => {
      try {
        const savedAccount = window.localStorage.getItem("shonkhonil-account");
        setHasAccount(Boolean(savedAccount));
      } catch {
        setHasAccount(false);
      }
    };

    syncAccountState();
    window.addEventListener("storage", syncAccountState);
    window.addEventListener("shonkhonil-auth-change", syncAccountState);

    return () => {
      window.removeEventListener("storage", syncAccountState);
      window.removeEventListener("shonkhonil-auth-change", syncAccountState);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handlePointer = (event) => {
      if (drawerRef.current?.contains(event.target) || menuButtonRef.current?.contains(event.target)) return;
      setMenuOpen(false);
    };
    const handleKey = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = priorOverflow;
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "top-0 md:top-2.5" : "top-0 md:top-5 xl:top-[30px]"
      }`}
    >
      <Container className="!px-0 md:!px-4 lg:!px-0">
        <nav
          aria-label="Main navigation"
          className={`relative flex w-full flex-col text-white transition-all duration-300 md:flex-row md:items-center md:rounded-2xl md:px-3 ${
            scrolled
              ? "border-b border-white/10 bg-[#0b141c] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] md:h-14 md:border md:border-white/15 md:bg-black/75 md:shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] md:backdrop-blur-xl xl:h-16"
              : "border-b border-white/10 bg-[#0b141c] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] md:h-16 md:border md:border-white/15 md:bg-white/[0.11] md:shadow-[0_10px_35px_-10px_rgba(9,27,54,0.08)] md:backdrop-blur-[40px] xl:h-20"
          }`}
        >
          {/* Desktop Layout */}
          <div className="hidden w-full items-center justify-between gap-4 xl:flex">
            <Link aria-label="Shonkhonil Home" className="shrink-0" href="/">
              <Image
                src="/images/logo.png"
                alt="Shonkhonil"
                width={102}
                height={57}
                className={`h-auto transition-all duration-300 ${
                  scrolled ? "w-[88px]" : "w-[102px]"
                }`}
                priority
              />
            </Link>

            <NavigationLinks />

            <div className="flex shrink-0 items-center gap-2">
              <SearchField className="w-[190px] shrink-0" scrolled={scrolled} onSearch={submitSearch} />
              <WishlistAction />
              <CartAction />
              <span
                aria-hidden="true"
                className="h-6 w-px shrink-0 bg-white/25"
              />
              <IconAction
                label={hasAccount ? "Profile" : "Sign in"}
                onClick={() => router.push(hasAccount ? "/profile" : "/login")}
                src="/images/profile.svg"
              />
              <Link
                className={`flex h-8 shrink-0 items-center justify-center rounded-full px-4 text-sm font-semibold leading-5 transition-all ${
                  scrolled
                    ? "bg-white text-[#091b36] shadow-sm hover:bg-[#f0f3ff]"
                    : "bg-[#252525] text-white shadow-[0_4px_8px_rgba(9,27,54,0.12)]"
                }`}
                href={hasAccount ? "/profile" : "/login"}
              >
                {hasAccount ? "Profile" : "Login"}
              </Link>
            </div>
          </div>

          {/* Mobile Sticky Header (< 768px) */}
          <div className="flex w-full flex-col pb-[11px] md:hidden">
            <div className="flex items-center justify-between px-[14px] py-[10px]">
              <div className="flex items-center gap-[10px]">
                <button
                  aria-controls="mobile-navigation"
                  aria-expanded={menuOpen}
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  ref={menuButtonRef}
                  className="flex size-9 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                  onClick={() => setMenuOpen((open) => !open)}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="h-3 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                    viewBox="0 0 16 12"
                  >
                    {menuOpen ? (
                      <path d="m2 1 12 10M14 1 2 11" />
                    ) : (
                      <path d="M1 1.5h14M1 6h14M1 10.5h14" />
                    )}
                  </svg>
                </button>

                <Link
                  aria-label="Shonkhonil Home"
                  className="shrink-0"
                  href="/"
                  onClick={() => setMenuOpen(false)}
                >
                  <Image
                    src="/images/logo.png"
                    alt="Shonkhonil"
                    width={102}
                    height={57}
                    className="h-auto w-16"
                    priority
                  />
                </Link>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  aria-label="Search collection"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                  onClick={(event) => {
                    event.stopPropagation();
                    setMenuOpen(false);
                    document.getElementById("mobile-search-input")?.focus();
                  }}
                  type="button"
                >
                  <Image
                    src="/images/search.svg"
                    alt=""
                    width={14}
                    height={11}
                    className="max-h-[14px] max-w-[14px] shrink-0 object-contain brightness-0 invert"
                    style={{ width: "auto", height: "auto" }}
                  />
                </button>

                <WishlistAction mobile onNavigate={() => setMenuOpen(false)} />

                <CartAction mobile onNavigate={() => setMenuOpen(false)} />
              </div>
            </div>

            <div className="w-full px-[14px]">
              <label className="relative block w-full">
                <span className="sr-only">Search collection</span>
                <Image
                  src="/images/search.svg"
                  alt=""
                  width={11}
                  height={9}
                  className="pointer-events-none absolute left-3 top-1/2 max-h-[11px] max-w-[11px] shrink-0 -translate-y-1/2 object-contain opacity-60 brightness-0 invert"
                  style={{ width: "auto", height: "auto" }}
                />
                <input
                  id="mobile-search-input"
                  aria-label="Search collection"
                  onClick={(event) => {
                    event.stopPropagation();
                    setMenuOpen(false);
                  }}
                  onChange={() => {
                    setMenuOpen(false);
                  }}
                  onKeyDown={(event) => {
                    event.stopPropagation();
                    if (event.key === "Enter") {
                      event.preventDefault();
                      submitSearch(event.currentTarget.value);
                    }
                  }}
                  className="h-8 w-full rounded-full border border-white/15 bg-white/10 pl-[33px] pr-[13px] text-[12px] text-white outline-none placeholder:text-white/50 focus-visible:border-white/40"
                  placeholder="Search bespoke lawn, banarasi sarees, kurtis..."
                  type="search"
                />
              </label>
            </div>
          </div>

          {/* Tablet Layout (768px to <1280px) */}
          <div className="hidden w-full items-center md:flex xl:hidden">
            <Link
              aria-label="Shonkhonil Home"
              className="shrink-0"
              href="/"
              onClick={() => setMenuOpen(false)}
            >
              <Image
                src="/images/logo.png"
                alt="Shonkhonil"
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
                onClick={(event) => {
                  event.stopPropagation();
                  setMenuOpen(false);
                  document.getElementById("mobile-search-input")?.focus();
                }}
              />
              <WishlistAction onNavigate={() => setMenuOpen(false)} />
              <CartAction onNavigate={() => setMenuOpen(false)} />
              <IconAction
                label={hasAccount ? "Profile" : "Sign in"}
                onClick={() => router.push(hasAccount ? "/profile" : "/login")}
                src="/images/profile.svg"
              />
              <Button
                aria-controls="mobile-navigation"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="!h-8 !w-8 !rounded-full !border-0 !bg-transparent !p-1 !text-white hover:!bg-white/15"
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

          {/* Mobile Drawer */}
          {menuOpen && (
            <div
              className="absolute left-0 right-0 top-full mt-2 flex flex-col gap-3 rounded-2xl border border-white/15 bg-black/90 p-3 text-white shadow-2xl backdrop-blur-xl xl:hidden"
              id="mobile-navigation"
              ref={drawerRef}
            >
              <NavigationLinks mobile onNavigate={() => setMenuOpen(false)} />
              <SearchField className="w-full" scrolled onSearch={submitSearch} />
              <Link
                className="rounded-full bg-white px-4 py-2 text-center text-sm font-semibold text-[#091b36]"
                href={hasAccount ? "/profile" : "/login"}
                onClick={() => setMenuOpen(false)}
              >
                {hasAccount ? "Profile" : "Login"}
              </Link>
            </div>
          )}
        </nav>
      </Container>
    </header>
  );
}
