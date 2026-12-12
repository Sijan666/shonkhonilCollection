"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FaCheck, FaShoppingBag, FaTimes } from "react-icons/fa";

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
        <div
          aria-live="polite"
          className="fixed right-3 bottom-3 z-50 flex w-[calc(100vw-1.5rem)] max-w-[340px] items-center gap-2.5 rounded-xl border border-[#2896b4]/45 bg-[#091b36]/95 px-3.5 py-2.5 text-white shadow-[0_14px_34px_rgba(9,27,54,0.35)] backdrop-blur-xl sm:right-5 sm:bottom-5 sm:w-auto sm:min-w-[290px] sm:max-w-[360px]"
          role="status"
        >
          <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0f294a]">
            {toast.image ? (
              <Image
                alt={toast.title}
                className="object-cover"
                fill
                sizes="40px"
                src={toast.image}
              />
            ) : (
              <div className="flex size-full items-center justify-center text-[#62d4ff]">
                <FaShoppingBag aria-hidden="true" className="size-4" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.8px] text-[#62d4ff] uppercase">
              <FaCheck aria-hidden="true" className="size-2.5 shrink-0" />
              <span>Added to Bag</span>
            </p>
            <p className="truncate text-[12.5px] font-semibold leading-4.5 text-white">
              {toast.title}
            </p>
          </div>

          <Link
            className="shrink-0 cursor-pointer rounded-full bg-[#0f718c] px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0c5d73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            href="/cart"
            onClick={dismissToast}
          >
            View Cart
          </Link>

          <button
            aria-label="Dismiss notification"
            className="shrink-0 cursor-pointer p-1 text-white/65 transition-colors hover:text-white"
            onClick={dismissToast}
            type="button"
          >
            <FaTimes aria-hidden="true" className="size-3" />
          </button>
        </div>
      )}
    </AddToCartAnimationContext.Provider>
  );
}

export function useAddToCartAnimation() {
  return useContext(AddToCartAnimationContext);
}
