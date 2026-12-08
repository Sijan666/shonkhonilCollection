"use client";

export default function PromoCodeField({
  message,
  onApply,
  onChange,
  onRemove,
  value,
  appliedCode,
}) {
  return (
    <div>
      {appliedCode && (
        <div className="mt-5 flex min-w-0 items-center gap-2">
          <span className="rounded-full border border-[#b7e3d1] bg-[#effaf5] px-3 py-1 text-[10px] font-semibold text-[#176447]">
            Applied: {appliedCode}
          </span>
        </div>
      )}
      <div className="mt-5 flex min-w-0 gap-2">
        <label className="sr-only" htmlFor="promo-code">
          Privilege code
        </label>
        <input
          autoComplete="off"
          className="h-10 min-w-0 flex-1 rounded-full border border-[#d7dee8] px-3.5 text-[11px] uppercase text-[#091b36] outline-none focus:border-[#2796b4]"
          id="promo-code"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onApply();
            }
          }}
          onChange={(event) => onChange(event.target.value)}
          value={value}
        />
        {appliedCode ? (
          <button
            className="h-10 shrink-0 rounded-full border border-[#a13e3e] px-4 text-[11px] font-semibold text-[#a13e3e] transition-colors hover:bg-[#a13e3e] hover:text-white"
            onClick={onRemove}
            type="button"
          >
            Remove
          </button>
        ) : (
          <button
            className="h-10 shrink-0 rounded-full border border-[#091b36] px-4 text-[11px] font-semibold text-[#091b36] transition-colors hover:bg-[#091b36] hover:text-white disabled:opacity-50"
            disabled={!value.trim()}
            onClick={onApply}
            type="button"
          >
            Apply
          </button>
        )}
      </div>
      {message && (
        <p
          aria-live="polite"
          className={`mt-2 text-[10px] leading-4 ${appliedCode ? "text-[#176447]" : "text-[#a13e3e]"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
