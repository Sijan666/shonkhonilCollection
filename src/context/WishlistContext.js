"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const WishlistContext = createContext(null);
const WISHLIST_STORAGE_KEY = "shonkhonil-wishlist";
const WISHLIST_EVENT = "shonkhonil-wishlist-change";

export function buildWishlistKey(product = {}) {
  return String(product.slug || product.id || "").trim().toLowerCase();
}

function normalizeWishlistItem(product) {
  const key = buildWishlistKey(product);
  if (!key || !product.title || !product.image) return null;
  const price = Number(
    String(product.priceValue ?? product.price ?? "").replace(/[^\d.]/g, ""),
  );
  const originalPrice = Number(
    String(
      product.originalPrice ?? product.oldPriceValue ?? product.oldPrice ?? "",
    ).replace(/[^\d.]/g, ""),
  );

  return {
    key,
    id: product.id ?? product.slug,
    slug: product.slug || "",
    title: product.title,
    price: Number.isFinite(price) ? price : 0,
    originalPrice: Number.isFinite(originalPrice) ? originalPrice : 0,
    image: product.image,
    category: product.category || "",
    badge: product.badge || "",
    sizes: Array.isArray(product.sizes) ? product.sizes : [],
    colors: Array.isArray(product.colors) ? product.colors : [],
  };
}

function readWishlist() {
  try {
    const value = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    const storedItems = value ? JSON.parse(value) : [];
    if (!Array.isArray(storedItems)) return [];

    const uniqueItems = new Map();
    storedItems.forEach((item) => {
      const normalized = normalizeWishlistItem(item);
      if (normalized) uniqueItems.set(normalized.key, normalized);
    });
    return Array.from(uniqueItems.values());
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [mounted, setMounted] = useState(false);
  const itemsRef = useRef([]);

  useEffect(() => {
    const syncWishlist = () => {
      const nextItems = readWishlist();
      itemsRef.current = nextItems;
      setItems(nextItems);
    };

    syncWishlist();
    // Wishlist state is read from browser storage after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    window.addEventListener(WISHLIST_EVENT, syncWishlist);
    window.addEventListener("storage", syncWishlist);

    return () => {
      window.removeEventListener(WISHLIST_EVENT, syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  const commitWishlist = useCallback((nextItems) => {
    const uniqueItems = Array.from(
      new Map(nextItems.map((item) => [item.key, item])).values(),
    );
    itemsRef.current = uniqueItems;
    setItems(uniqueItems);

    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(uniqueItems),
      );
      window.dispatchEvent(new Event(WISHLIST_EVENT));
    } catch {
      // Keep the in-memory wishlist available when browser storage is unavailable.
    }
  }, []);

  const isWishlisted = useCallback((productOrKey) => {
    const key = typeof productOrKey === "string"
      ? productOrKey.trim().toLowerCase()
      : buildWishlistKey(productOrKey || {});
    return items.some((item) => item.key === key);
  }, [items]);

  const toggleWishlist = useCallback((product) => {
    const item = normalizeWishlistItem(product);
    if (!item) return;

    const exists = itemsRef.current.some((entry) => entry.key === item.key);
    commitWishlist(
      exists
        ? itemsRef.current.filter((entry) => entry.key !== item.key)
        : [...itemsRef.current, item],
    );
  }, [commitWishlist]);

  const removeFromWishlist = useCallback((key) => {
    const normalizedKey = String(key || "").trim().toLowerCase();
    commitWishlist(itemsRef.current.filter((item) => item.key !== normalizedKey));
  }, [commitWishlist]);

  const clearWishlist = useCallback(() => {
    commitWishlist([]);
  }, [commitWishlist]);

  const value = useMemo(() => ({
    items,
    mounted,
    toggleWishlist,
    removeFromWishlist,
    isWishlisted,
    clearWishlist,
    wishlistCount: items.length,
  }), [
    items,
    mounted,
    toggleWishlist,
    removeFromWishlist,
    isWishlisted,
    clearWishlist,
  ]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider.");
  }
  return context;
}
