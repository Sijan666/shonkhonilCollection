"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const AddToCartToast = dynamic(() => import("./AddToCartToast"), {
  ssr: false,
});

const AddToCartAnimationContext = createContext(null);

const FLY_DURATION_MS = 1250;
const ARRIVE_PULSE_DELAY_MS = 1120;
const TOAST_DURATION_MS = 2400;

function findVisibleCartTarget() {
  if (typeof document === "undefined") {
    return null;
  }

  const targets = document.querySelectorAll('[data-cart-target="true"]');
  for (const target of targets) {
    const rect = target.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return rect;
    }
  }

  return null;
}

function launchFlyOrb(sourceRect, targetRect, productImage) {
  if (typeof document === "undefined") {
    return null;
  }

  const orbSize = 44;
  const startX = sourceRect.left + sourceRect.width / 2 - orbSize / 2;
  const startY = sourceRect.top + sourceRect.height / 2 - orbSize / 2;
  const endX = targetRect.left + targetRect.width / 2 - orbSize / 2;
  const endY = targetRect.top + targetRect.height / 2 - orbSize / 2;
  const midX = (startX + endX) / 2;
  const arcLift = Math.min(84, Math.max(32, Math.abs(endX - startX) * 0.18));
  const midY = Math.min(startY, endY) - arcLift;
  const lateX = startX + (endX - startX) * 0.78;
  const lateY = startY + (endY - startY) * 0.78 - arcLift * 0.25;

  const orb = document.createElement("div");
  orb.setAttribute("aria-hidden", "true");
  orb.className =
    "pointer-events-none fixed top-0 left-0 z-50 size-11 overflow-hidden rounded-full border-2 border-[#2896b4] bg-[#091b36] shadow-[0_8px_24px_rgba(40,150,180,0.45)]";

  if (productImage) {
    orb.style.backgroundImage = `url("${productImage}")`;
    orb.style.backgroundSize = "cover";
    orb.style.backgroundPosition = "center";
  }

  document.body.appendChild(orb);

  const animation = orb.animate(
    [
      {
        offset: 0,
        transform: `translate3d(${startX}px, ${startY}px, 0) scale(1)`,
        opacity: 1,
      },
      {
        offset: 0.45,
        transform: `translate3d(${midX}px, ${midY}px, 0) scale(0.9)`,
        opacity: 1,
      },
      {
        offset: 0.8,
        transform: `translate3d(${lateX}px, ${lateY}px, 0) scale(0.58)`,
        opacity: 1,
      },
      {
        offset: 1,
        transform: `translate3d(${endX}px, ${endY}px, 0) scale(0.32)`,
        opacity: 0,
      },
    ],
    {
      duration: FLY_DURATION_MS,
      easing: "cubic-bezier(0.35, 0, 0.35, 1)",
      fill: "forwards",
    },
  );

  const cleanup = () => {
    if (orb.parentNode) {
      orb.parentNode.removeChild(orb);
    }
  };

  animation.onfinish = cleanup;
  animation.oncancel = cleanup;

  return cleanup;
}

export function AddToCartAnimationProvider({ children }) {
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const pulseTimerRef = useRef(null);
  const orbCleanupsRef = useRef(new Set());

  useEffect(() => {
    const cleanups = orbCleanupsRef.current;
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (pulseTimerRef.current) {
        window.clearTimeout(pulseTimerRef.current);
      }
      cleanups.forEach((cleanup) => cleanup());
      cleanups.clear();
    };
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const triggerAddToCartAnimation = useCallback((sourceEl, product) => {
    if (sourceEl && typeof sourceEl.getBoundingClientRect === "function") {
      const sourceRect = sourceEl.getBoundingClientRect();
      const targetRect = findVisibleCartTarget();

      if (sourceRect.width > 0 && targetRect) {
        const cleanup = launchFlyOrb(sourceRect, targetRect, product?.image);
        if (cleanup) {
          orbCleanupsRef.current.add(cleanup);
          window.setTimeout(() => {
            orbCleanupsRef.current.delete(cleanup);
          }, FLY_DURATION_MS + 50);
        }

        if (pulseTimerRef.current) {
          window.clearTimeout(pulseTimerRef.current);
        }
        pulseTimerRef.current = window.setTimeout(() => {
          window.dispatchEvent(new Event("shonkhonil-cart-arrive"));
        }, ARRIVE_PULSE_DELAY_MS);
      }
    }

    if (product?.title) {
      setToast({
        id: Date.now(),
        title: product.title,
        image: product.image || "",
      });

      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, TOAST_DURATION_MS);
    }
  }, []);

  const value = useMemo(
    () => ({
      triggerAddToCartAnimation,
    }),
    [triggerAddToCartAnimation],
  );

  return (
    <AddToCartAnimationContext.Provider value={value}>
      {children}

      {toast && (
        <AddToCartToast onDismiss={dismissToast} toast={toast} />
      )}
    </AddToCartAnimationContext.Provider>
  );
}

export function useAddToCartAnimation() {
  return useContext(AddToCartAnimationContext);
}
