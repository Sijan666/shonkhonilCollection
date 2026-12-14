"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FiMenu, FiSearch, FiUser, FiX } from "react-icons/fi";
import Container from "../ui/Container";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { FaRegHeart } from "react-icons/fa";
import { SHOP_PRODUCTS } from "../shop/shopData";

function WishlistAction({ mobile = false, onNavigate }) {
  const { wishlistCount, mounted } = useWishlist();

  return (
    <Link
      aria-label={mounted && wishlistCount > 0 ? `Wishlist, ${wishlistCount} saved pieces` : "Wishlist"}
      className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full p-0 leading-none text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        mobile
          ? "h-9 w-9 hover:bg-white/10"
          : "h-8 w-8 hover:bg-white/15"
      }`}
      href="/wishlist"
      onClick={onNavigate}
    >
      <FaRegHeart
        aria-hidden="true"
        className={mobile ? "size-5" : "size-4.5"}
      />
      {mounted && wishlistCount > 0 && (
        <span className="absolute -right-1 -top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#0f5c73] px-1 text-[9px] font-bold leading-none text-white ring-2 ring-[#091b36]">
          {wishlistCount > 99 ? "99+" : wishlistCount}
        </span>
      )}
    </Link>
  );
}

function CartAction({ mobile = false, onNavigate }) {
  const { totalItems, mounted } = useCart();
  const hasHydratedRef = useRef(false);
  const prevTotalRef = useRef(0);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const pulseTimerRef = useRef(null);

  useEffect(() => {
    const handleCartArrive = () => {
      setIsPulsing(true);
      if (pulseTimerRef.current) {
        clearTimeout(pulseTimerRef.current);
      }
      pulseTimerRef.current = setTimeout(() => {
        setIsPulsing(false);
      }, 550);
    };

    window.addEventListener("shonkhonil-cart-arrive", handleCartArrive);
    return () => {
      window.removeEventListener("shonkhonil-cart-arrive", handleCartArrive);
      if (pulseTimerRef.current) {
        clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mounted) {
      return undefined;
    }

    if (!hasHydratedRef.current) {
      hasHydratedRef.current = true;
      prevTotalRef.current = totalItems;
      return undefined;
    }

    if (totalItems > prevTotalRef.current) {
      setIsHighlighted(true);
      const timer = setTimeout(() => setIsHighlighted(false), 1500);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(timer);
    }

    prevTotalRef.current = totalItems;
    return undefined;
  }, [mounted, totalItems]);

  return (
    <Link
      aria-label={mounted && totalItems > 0 ? `Shopping cart, ${totalItems} items` : "Shopping cart"}
      className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full p-0 leading-none text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        mobile
          ? "h-9 w-9 hover:bg-white/10"
          : "h-8 w-8 hover:bg-white/15"
      } ${
        isPulsing
          ? "ring-2 ring-[#2896b4] shadow-[0_0_16px_rgba(40,150,180,0.45)]"
          : ""
      }`}
      data-cart-target="true"
      href="/cart"
      onClick={onNavigate}
    >
      <HiOutlineShoppingBag
        aria-hidden="true"
        className={mobile ? "size-5" : "h-5 w-4"}
      />
      {mounted && totalItems > 0 && (
        <span
          className={`absolute -right-0.5 -top-0.5 flex min-h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold leading-none text-white transition-all duration-300 ${
            isPulsing
              ? "bg-[#0f5c73] ring-2 ring-[#2896b4]"
              : isHighlighted
                ? "bg-[#0f5c73] ring-2 ring-[#62d4ff]"
                : "bg-[#0f5c73] ring-2 ring-[#091b36]"
          }`}
        >
          {(isHighlighted || isPulsing) && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full bg-[#2dd4bf]/75"
            />
          )}
          <span className="relative">
            {totalItems > 99 ? "99+" : totalItems}
          </span>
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

function SearchField({
  className = "",
  mobile = false,
  query,
  open,
  results,
  inputRef,
  containerRef,
  onQueryChange,
  onOpen,
  onClose,
  onResultSelect,
}) {
  return (
    <form
      className={`relative flex min-w-0 items-center gap-2 rounded-full border border-white/15 bg-white/10 transition-colors focus-within:border-[#01c0fb]/60 focus-within:bg-white/15 ${
        mobile ? "h-8 px-3" : "h-10 px-4"
      } ${className}`}
      onFocus={() => {
        if (query.trim()) onOpen(true);
      }}
      onSubmit={(event) => {
        event.preventDefault();
        onOpen(Boolean(query.trim()));
      }}
      ref={containerRef}
    >
      <FiSearch
        aria-hidden="true"
        className={mobile ? "size-3 shrink-0 text-white/75" : "size-4 shrink-0 text-white/75"}
      />
      <input
        aria-label="Search the collection"
        aria-autocomplete="list"
        aria-controls={mobile ? "mobile-live-search-results" : "desktop-live-search-results"}
        aria-expanded={open && Boolean(query.trim())}
        aria-haspopup="listbox"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/75"
        id={mobile ? "mobile-navbar-search" : "desktop-navbar-search"}
        onChange={(event) => {
          onQueryChange(event.target.value);
          onOpen(Boolean(event.target.value.trim()));
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            onClose();
          }
        }}
        placeholder="Search the collection..."
        ref={inputRef}
        role="combobox"
        value={query}
        type="text"
      />
      {query && (
        <button
          aria-label="Clear search"
          className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          onClick={() => {
            onQueryChange("");
            onClose();
            inputRef.current?.focus();
          }}
          type="button"
        >
          <FiX aria-hidden="true" className="size-4" />
        </button>
      )}
      <SearchResultsDropdown
        id={mobile ? "mobile-live-search-results" : "desktop-live-search-results"}
        mobile={mobile}
        onResultSelect={onResultSelect}
        open={open && Boolean(query.trim())}
        query={query}
        results={results}
      />
    </form>
  );
}

function SearchResultsDropdown({
  id,
  mobile,
  onResultSelect,
  open,
  query,
  results,
}) {
  if (!open) {
    return null;
  }

  return (
    <div
      className={`absolute top-full z-50 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-[#091b36]/95 shadow-2xl backdrop-blur-xl ${
        mobile
          ? "left-0 right-0 w-auto"
          : "right-0 w-[min(24rem,calc(100vw_-_2rem))]"
      }`}
    >
      {results.length > 0 ? (
        <ul
          aria-label="Search results"
          className="max-h-[min(24rem,calc(100vh_-_10rem))] overflow-y-auto p-2"
          id={id}
          role="listbox"
        >
          {results.map((product) => (
            <li key={product.id} role="none">
              <Link
                className="flex min-w-0 items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                href={product.slug ? `/shop/${product.slug}` : "/shop"}
                onClick={onResultSelect}
                role="option"
              >
                <Image
                  alt=""
                  className="h-[60px] w-12 shrink-0 rounded-lg object-cover"
                  height={60}
                  sizes="48px"
                  src={product.image}
                  width={48}
                />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="truncate text-[13px] font-semibold leading-5 text-white">
                    {product.title}
                  </span>
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate rounded-full bg-white/10 px-2 py-0.5 text-[10px] leading-4 text-[#cbd5e1]">
                      {product.category}
                    </span>
                    {product.fabric && (
                      <span className="truncate text-[10px] text-white/75">
                        {product.fabric}
                      </span>
                    )}
                  </span>
                  <span className="flex min-w-0 items-baseline gap-2 text-[12px] font-semibold leading-4 text-[#8de1fb]">
                    <span>{product.price || `৳ ${product.priceValue}`}</span>
                    {product.oldPrice && (
                      <>
                        <span className="truncate text-[10px] font-normal text-white/75 line-through">
                          {product.oldPrice}
                        </span>
                        {product.discount && (
                          <span className="text-[10px] font-medium text-[#f9c77a]">
                            {product.discount}
                          </span>
                        )}
                      </>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p
          className="px-4 py-5 text-center text-[13px] leading-5 text-white/80"
          id={id}
          role="status"
        >
          No pieces match “{query.trim()}”. Try another style, fabric, or collection.
        </p>
      )}
    </div>
  );
}

function IconAction({
  label,
  Icon,
  iconClassName = "size-5",
  count,
  badgeClass = "",
  onClick,
}) {
  return (
    <button
      aria-label={label}
      className="relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full p-0 leading-none text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
      onClick={onClick}
      type="button"
    >
      <Icon aria-hidden="true" className={iconClassName} />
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
          ? "flex flex-col items-start gap-1"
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
                ? `inline-flex w-fit rounded-full bg-[linear-gradient(109.65deg,#0f5c73_11.68%,#115e75_95.23%)] ${mobile ? "px-5 py-2.5" : "px-4 py-1.5"} text-sm font-semibold leading-5.5 text-white shadow-[0_4px_7px_rgba(8,120,209,0.25)]`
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
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const scrolled = true;
  const [hasAccount, setHasAccount] = useState(false);
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const desktopSearchInputRef = useRef(null);
  const mobileSearchInputRef = useRef(null);
  const pathname = usePathname();

  const searchResults = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
    if (!normalizedQuery) return [];

    return SHOP_PRODUCTS.filter((product) => {
      const searchableFields = [
        product.title,
        product.category,
        product.fabric,
        product.collection,
        ...(product.tags || []),
      ];
      return searchableFields.some((field) =>
        String(field || "").toLocaleLowerCase().includes(normalizedQuery),
      );
    }).slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    if (!searchOpen) return undefined;

    const handlePointerDown = (event) => {
      const insideDesktopSearch = desktopSearchRef.current?.contains(event.target);
      const insideMobileSearch = mobileSearchRef.current?.contains(event.target);
      if (!insideDesktopSearch && !insideMobileSearch) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  function handleSearchResultSelect() {
    setSearchOpen(false);
    setSearchQuery("");
    setMenuOpen(false);
  }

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
        scrolled ? "top-0 md:top-2.5" : "top-0 md:top-5 xl:top-7.5"
      }`}
    >
      <Container className="px-0! md:px-4! lg:px-0!">
        <nav
          aria-label="Main navigation"
          className={`relative flex w-full flex-col text-white transition-all duration-300 xl:flex-row xl:items-center md:rounded-2xl md:px-3 ${
            scrolled
              ? "border-b border-white/10 bg-[#0b141c] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] md:border md:border-white/15 md:bg-black/75 md:shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] md:backdrop-blur-xl xl:h-16"
              : "border-b border-white/10 bg-[#0b141c] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] md:border md:border-white/15 md:bg-white/11 md:shadow-[0_10px_35px_-10px_rgba(9,27,54,0.08)] md:backdrop-blur-2xl xl:h-20"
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
                sizes="(max-width: 1279px) 88px, 102px"
                className={`h-auto transition-all duration-300 ${
                  scrolled ? "w-22" : "w-25.5"
                }`}
                priority
              />
            </Link>

            <NavigationLinks />

            <div className="flex shrink-0 items-center gap-2">
              <SearchField
                className="w-47.5 shrink-0"
                containerRef={desktopSearchRef}
                inputRef={desktopSearchInputRef}
                onClose={() => setSearchOpen(false)}
                onOpen={setSearchOpen}
                onQueryChange={setSearchQuery}
                onResultSelect={handleSearchResultSelect}
                open={searchOpen}
                query={searchQuery}
                results={searchResults}
              />
              <WishlistAction />
              <CartAction />
              <span
                aria-hidden="true"
                className="h-6 w-px shrink-0 bg-white/25"
              />
              <IconAction
                label={hasAccount ? "Profile" : "Sign in"}
                Icon={FiUser}
                onClick={() => router.push(hasAccount ? "/profile" : "/login")}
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
          <div className="flex w-full flex-col pb-2.75 xl:hidden">
            <div className="flex items-center justify-between px-3.5 py-2.5">
              <Link
                aria-label="Shonkhonil Home"
                className="flex shrink-0 items-center"
                href="/"
                onClick={() => setMenuOpen(false)}
              >
                <Image
                  src="/images/logo.png"
                  alt="Shonkhonil"
                  width={102}
                  height={57}
                  sizes="(max-width: 639px) 64px, 84px"
                  className="h-auto w-16 sm:w-21"
                  priority
                />
              </Link>

              <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
                <button
                  aria-label="Search collection"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full p-0 leading-none text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                  onClick={(event) => {
                    event.stopPropagation();
                    setMenuOpen(false);
                    mobileSearchInputRef.current?.focus();
                  }}
                  type="button"
                >
                  <FiSearch
                    aria-hidden="true"
                    className="size-5 shrink-0"
                  />
                </button>

                <WishlistAction mobile onNavigate={() => setMenuOpen(false)} />

                <CartAction mobile onNavigate={() => setMenuOpen(false)} />

                <button
                  aria-controls="mobile-navigation"
                  aria-expanded={menuOpen}
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full p-0 leading-none text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                  onClick={() => setMenuOpen((open) => !open)}
                  ref={menuButtonRef}
                  type="button"
                >
                  {menuOpen ? (
                    <FiX
                      aria-hidden="true"
                      className="size-5 shrink-0"
                    />
                  ) : (
                    <FiMenu
                      aria-hidden="true"
                      className="size-5 shrink-0"
                    />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-2.5 w-full px-3.5">
              <SearchField
                className="w-full"
                containerRef={mobileSearchRef}
                inputRef={mobileSearchInputRef}
                mobile
                onClose={() => setSearchOpen(false)}
                onOpen={setSearchOpen}
                onQueryChange={setSearchQuery}
                onResultSelect={handleSearchResultSelect}
                open={searchOpen}
                query={searchQuery}
                results={searchResults}
              />
            </div>
          </div>

          {/* Mobile Drawer */}
          {menuOpen && (
            <div
              className="absolute left-0 right-0 top-full flex flex-col gap-3 rounded-2xl border border-white/15 bg-black/90 p-3 text-white shadow-2xl backdrop-blur-xl xl:hidden"
              id="mobile-navigation"
              ref={drawerRef}
            >
              <NavigationLinks mobile onNavigate={() => setMenuOpen(false)} />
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
