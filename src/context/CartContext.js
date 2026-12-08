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

const CartContext = createContext(null);
const CART_STORAGE_KEY = "shonkhonil-cart";
const CART_EVENT = "shonkhonil-cart-change";
const PROMO_STORAGE_KEY = "shonkhonil-promo";

function readSavedPromo() {
  try {
    const value = window.localStorage.getItem(PROMO_STORAGE_KEY);
    const saved = value ? JSON.parse(value) : null;
    return typeof saved?.code === "string" ? saved.code : "";
  } catch {
    return "";
  }
}

function getPromotionDiscount(code, items, subtotal, deliveryFee) {
  if (code === "SHONKHONIL30") {
    return Math.round(subtotal * 0.3);
  }

  if (code === "SHONKHONIL15") {
    return Math.round(subtotal * 0.15);
  }

  if (code === "BRIDAL20" && subtotal > 8000) {
    const eligibleSubtotal = items.reduce((total, item) => {
      const category = `${item.category || ""} ${item.title || ""}`;
      return /bridal|festive|jamdani/i.test(category)
        ? total + item.price * item.quantity
        : total;
    }, 0);
    return Math.round(eligibleSubtotal * 0.2);
  }

  if (code === "FREESHIPBD") {
    return deliveryFee;
  }

  return 0;
}

function getOrderHistory() {
  try {
    const value = window.localStorage.getItem("shonkhonil-orders");
    const orders = value ? JSON.parse(value) : [];
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

function normalizeVariant(value) {
  return String(value || "").trim().toLowerCase();
}

function resolveCartOptions(product, options = {}) {
  const defaultSize = product.sizes?.[0] || "M";
  const firstColor = product.colors?.[0];
  const defaultColor = firstColor?.name || firstColor || "Standard";

  return {
    size: String(options.size || product.size || defaultSize).trim(),
    color: String(options.color || product.color || defaultColor).trim(),
  };
}

export function buildCartItemKey(product, options = {}) {
  const identifier = String(product.slug || product.id || "").trim().toLowerCase();
  const variants = resolveCartOptions(product, options);
  return [
    identifier,
    normalizeVariant(variants.size),
    normalizeVariant(variants.color),
  ].join("::");
}

function normalizeStoredItem(item) {
  if (
    !item ||
    (item.id == null && !item.slug) ||
    item.price == null ||
    item.quantity == null
  ) {
    return null;
  }

  const price = Number(item.price) || 0;
  const quantity = Number(item.quantity);
  if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(quantity)) {
    return null;
  }

  const normalized = {
    ...item,
    id: item.id ?? item.slug,
    price,
    quantity: Math.max(1, Math.floor(quantity || 1)),
    ...resolveCartOptions(item, item),
  };

  return {
    ...normalized,
    itemKey: buildCartItemKey(normalized, normalized),
  };
}

function readCart() {
  try {
    const value = window.localStorage.getItem(CART_STORAGE_KEY);
    const items = value ? JSON.parse(value) : [];
    if (!Array.isArray(items)) {
      return [];
    }

    const normalizedItems = items.map(normalizeStoredItem).filter(Boolean);
    const uniqueItems = new Map();

    normalizedItems.forEach((item) => {
      const existing = uniqueItems.get(item.itemKey);
      uniqueItems.set(
        item.itemKey,
        existing
          ? { ...existing, quantity: existing.quantity + item.quantity }
          : item,
      );
    });

    return Array.from(uniqueItems.values());
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [appliedPromo, setAppliedPromo] = useState("");
  const [mounted, setMounted] = useState(false);
  const itemsRef = useRef([]);
  const lastAddRef = useRef({ key: "", time: 0 });
  const subtotal =
    items.reduce(
      (total, item) => total + Math.round(item.price * 100) * item.quantity,
      0,
    ) / 100;
  const deliveryFee = subtotal >= 5000 ? 0 : subtotal > 0 ? 120 : 0;

  useEffect(() => {
    const syncCart = () => {
      const nextItems = readCart();
      itemsRef.current = nextItems;
      setItems(nextItems);
    };
    syncCart();
    // Promotion state is read from browser storage after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAppliedPromo(readSavedPromo());
    setMounted(true);
    const syncPromo = () => setAppliedPromo(readSavedPromo());
    window.addEventListener(CART_EVENT, syncCart);
    window.addEventListener("storage", syncCart);
    window.addEventListener("shonkhonil-promo-change", syncPromo);
    return () => {
      window.removeEventListener(CART_EVENT, syncCart);
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("shonkhonil-promo-change", syncPromo);
    };
  }, []);

  const commitCart = useCallback((nextItems) => {
    itemsRef.current = nextItems;
    setItems(nextItems);
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event(CART_EVENT));
    } catch {
      // Keep the in-memory cart usable when browser storage is unavailable.
    }
  }, []);

  const addToCart = useCallback((product, options = { size: "M", color: "", quantity: 1 }) => {
    const requestedQuantity = Number(options.quantity);
    const quantity = Number.isFinite(requestedQuantity)
      ? Math.max(1, Math.floor(requestedQuantity || 1))
      : 1;
    const productId = product.id ?? product.slug;
    const parsedPrice =
      Number(product.priceValue) ||
      Number(String(product.price || "").replace(/[^\d]/g, "")) ||
      0;

    if (productId == null || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      return;
    }

    const variants = resolveCartOptions(product, options);
    const item = {
      id: productId,
      slug: product.slug || "",
      title: product.title,
      price: parsedPrice,
      originalPrice:
        Number(product.originalPrice) ||
        Number(String(product.oldPrice || "").replace(/[^\d]/g, "")) ||
        0,
      image: product.image,
      category: product.category || "",
      ...variants,
      quantity,
    };
    const key = buildCartItemKey(product, variants);
    const now = Date.now();
    if (
      lastAddRef.current.key === key &&
      now - lastAddRef.current.time < 350
    ) {
      return;
    }
    lastAddRef.current = { key, time: now };

    const currentItems = itemsRef.current;
    const nextItems = [...currentItems];
    const existingIndex = nextItems.findIndex(
      (entry) => entry.itemKey === key,
    );

    if (existingIndex >= 0) {
      nextItems[existingIndex] = {
        ...nextItems[existingIndex],
        quantity: nextItems[existingIndex].quantity + quantity,
      };
    } else {
      nextItems.push({ ...item, itemKey: key });
    }

    commitCart(nextItems);
  }, [commitCart]);

  const updateQuantity = useCallback((itemKey, quantity) => {
    const parsedQuantity = Number(quantity);
    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      commitCart(itemsRef.current.filter((item) => item.itemKey !== itemKey));
      return;
    }

    const nextQuantity = Math.max(1, Math.floor(parsedQuantity));
    commitCart(itemsRef.current.map((item) =>
      item.itemKey === itemKey ? { ...item, quantity: nextQuantity } : item,
    ));
  }, [commitCart]);

  const removeFromCart = useCallback((itemKey) => {
    commitCart(itemsRef.current.filter((item) => item.itemKey !== itemKey));
  }, [commitCart]);

  const clearCart = useCallback(() => {
    commitCart([]);
    setAppliedPromo("");
    try {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
    } catch {
      // Keep cart actions usable when browser storage is unavailable.
    }
  }, [commitCart]);

  const applyPromoCode = useCallback((code, email = "") => {
    const normalizedCode = String(code || "").trim().toUpperCase();
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const deliveryFee = subtotal >= 5000 ? 0 : subtotal > 0 ? 120 : 0;
    let message = "";

    if (!items.length) {
      return { ok: false, message: "Add a piece to your bag before applying a code." };
    }

    if (normalizedCode === "SHONKHONIL15") {
      let accountEmail = normalizedEmail;
      if (!accountEmail) {
        try {
          const session = JSON.parse(
            window.localStorage.getItem("shonkhonil-account") || "null",
          );
          accountEmail = String(session?.email || "").trim().toLowerCase();
        } catch {
          accountEmail = "";
        }
      }

      if (accountEmail) {
        const priorOrder = getOrderHistory().some((order) =>
          String(order?.userEmail || order?.customer?.email || "")
            .trim()
            .toLowerCase() === accountEmail,
        );
        if (priorOrder) {
          return {
            ok: false,
            message: "This privilege code is available on a first order.",
          };
        }
      }
    } else if (normalizedCode === "SHONKHONIL30") {
      // Public offer available before guest contact details are entered.
    } else if (normalizedCode === "BRIDAL20") {
      if (subtotal <= 8000) {
        return {
          ok: false,
          message: "This code applies to orders above ৳8,000.",
        };
      }

      const eligibleSubtotal = items.reduce((total, item) => {
        const category = `${item.category || ""} ${item.title || ""}`;
        return /bridal|festive|jamdani/i.test(category)
          ? total + item.price * item.quantity
          : total;
      }, 0);
      if (eligibleSubtotal <= 0) {
        return {
          ok: false,
          message: "Add a bridal, festive, or Jamdani piece to use this code.",
        };
      }
    } else if (
      normalizedCode !== "FREESHIPBD" &&
      normalizedCode !== "SHONKHONIL30"
    ) {
      return { ok: false, message: "Invalid promo code." };
    }

    const nextDiscount = getPromotionDiscount(
      normalizedCode,
      items,
      subtotal,
      deliveryFee,
    );
    if (nextDiscount <= 0 && normalizedCode === "FREESHIPBD") {
      message = "Complimentary delivery applied.";
    } else if (normalizedCode === "SHONKHONIL30") {
      message = "30% savings applied.";
    } else if (normalizedCode === "SHONKHONIL15") {
      message = "15% first-order savings applied.";
    } else if (normalizedCode === "BRIDAL20") {
      message = "20% savings on eligible pieces applied.";
    } else {
      message = "Complimentary delivery applied.";
    }

    setAppliedPromo(normalizedCode);
    try {
      window.localStorage.setItem(
        PROMO_STORAGE_KEY,
        JSON.stringify({ code: normalizedCode }),
      );
      window.dispatchEvent(new Event("shonkhonil-promo-change"));
    } catch {
      // The promotion remains available for the current session.
    }

    return { ok: true, code: normalizedCode, discount: nextDiscount, message };
  }, [items, subtotal]);

  const removePromoCode = useCallback(() => {
    setAppliedPromo("");
    try {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
      window.dispatchEvent(new Event("shonkhonil-promo-change"));
    } catch {
      // Keep the in-memory promotion state usable when storage is unavailable.
    }
  }, []);

  const discountAmount = getPromotionDiscount(
    appliedPromo,
    items,
    subtotal,
    deliveryFee,
  );

  const value = useMemo(() => ({
    items,
    mounted,
    appliedPromo,
    discountAmount,
    deliveryFee,
    makeItemKey: buildCartItemKey,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
    totalItems: items.reduce((total, item) => total + item.quantity, 0),
    subtotal,
    grandTotal: Math.max(0, subtotal + deliveryFee - discountAmount),
  }), [
    items,
    mounted,
    appliedPromo,
    subtotal,
    deliveryFee,
    discountAmount,
    addToCart,
    applyPromoCode,
    removePromoCode,
    clearCart,
    removeFromCart,
    updateQuantity,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return context;
}
