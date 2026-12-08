const ORDER_STORAGE_KEY = "shonkhonil-orders";

function getSavedOrders() {
  try {
    const value = window.localStorage.getItem(ORDER_STORAGE_KEY);
    const orders = value ? JSON.parse(value) : [];
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

export function evaluatePromotion(code, { email, items, subtotal, deliveryFee }) {
  const normalizedCode = String(code || "").trim().toUpperCase();
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (normalizedCode === "SHONKHONIL30") {
    return {
      ok: true,
      code: normalizedCode,
      discount: Math.round(subtotal * 0.3),
      message: "30% savings applied.",
    };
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
      const hasPriorOrder = getSavedOrders().some(
        (order) =>
          order &&
          String(order.userEmail || order.customer?.email || "")
            .trim()
            .toLowerCase() === accountEmail,
      );

      if (hasPriorOrder) {
        return {
          ok: false,
          message: "This privilege code is available on a first order.",
        };
      }
    }

    return {
      ok: true,
      code: normalizedCode,
      discount: Math.round(subtotal * 0.15),
      message: "15% first-order savings applied.",
    };
  }

  if (normalizedCode === "BRIDAL20") {
    if (subtotal <= 8000) {
      return { ok: false, message: "This code applies to orders above ৳8,000." };
    }

    const eligibleSubtotal = items.reduce((total, item) => {
      const category = `${item.category || ""} ${item.title || ""}`;
      return /bridal|festive|jamdani/i.test(category)
        ? total + item.price * item.quantity
        : total;
    }, 0);

    if (eligibleSubtotal <= 0) {
      return { ok: false, message: "Add a bridal, festive, or Jamdani piece to use this code." };
    }

    return {
      ok: true,
      code: normalizedCode,
      discount: Math.round(eligibleSubtotal * 0.2),
      message: "20% savings on eligible pieces applied.",
    };
  }

  if (normalizedCode === "FREESHIPBD") {
    return {
      ok: true,
      code: normalizedCode,
      discount: deliveryFee,
      message: "Complimentary delivery applied.",
    };
  }

  return { ok: false, message: "Enter a valid privilege code." };
}
