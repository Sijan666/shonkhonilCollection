"use client";

import {
  PRICE_BRACKETS,
  SHOP_CATEGORIES,
  SHOP_FABRICS,
  SHOP_TAGS,
} from "./shopData";

export default function FilterSidebar({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  selectedBracket,
  onSelectBracket,
  maxPrice,
  onChangeMaxPrice,
  selectedFabrics,
  onToggleFabric,
  inStockOnly,
  onToggleInStock,
  selectedTags,
  onToggleTag,
  onClearAll,
  hasActiveFilters,
}) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-3">
        <h2 className="text-[15px] font-bold tracking-[0.4px] text-[#091b36] uppercase">
          Refine Selection
        </h2>
        {hasActiveFilters && (
          <button
            className="text-[12px] font-semibold text-[#0f718c] transition-colors hover:text-[#091b36]"
            onClick={onClearAll}
            type="button"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-col gap-2.5">
        <h3 className="text-[13px] font-bold text-[#091b36]">Category</h3>
        <div className="flex flex-col gap-1">
          {SHOP_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count = categoryCounts[category] ?? 0;
            return (
              <button
                aria-pressed={active}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                  active
                    ? "bg-[#091b36] font-semibold text-white"
                    : "text-[#404752] hover:bg-[#f0f3ff] hover:text-[#091b36]"
                }`}
                key={category}
                onClick={() => onSelectCategory(category)}
                type="button"
              >
                <span className="truncate">{category}</span>
                <span
                  className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-[#f1f5f9] text-[#64748b]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="flex flex-col gap-3 border-t border-[#e2e8f0] pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-bold text-[#091b36]">Price Range</h3>
          <span className="text-[12px] font-semibold text-[#0f718c]">
            Up to ৳{maxPrice.toLocaleString("en-US")}
          </span>
        </div>

        <input
          aria-label="Maximum price in BDT"
          className="h-1.5 w-full cursor-pointer accent-[#2796b4]"
          max={10000}
          min={1500}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          step={250}
          type="range"
          value={maxPrice}
        />

        <div className="flex justify-between text-[11px] text-[#64748b]">
          <span>৳1,500</span>
          <span>৳10,000</span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {PRICE_BRACKETS.map((bracket) => {
            const active = selectedBracket === bracket.id;
            return (
              <button
                aria-pressed={active}
                className={`rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                  active
                    ? "border-[#2796b4] bg-[#2796b4] text-white"
                    : "border-[#c3c3c3] bg-white text-[#404752] hover:border-[#2796b4] hover:text-[#091b36]"
                }`}
                key={bracket.id}
                onClick={() => onSelectBracket(active ? null : bracket.id)}
                type="button"
              >
                {bracket.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fabric / Material Filter */}
      <div className="flex flex-col gap-2.5 border-t border-[#e2e8f0] pt-5">
        <h3 className="text-[13px] font-bold text-[#091b36]">
          Fabric &amp; Material
        </h3>
        <div className="flex flex-col gap-2">
          {SHOP_FABRICS.map((fabric) => {
            const checked = selectedFabrics.includes(fabric);
            return (
              <label
                className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#404752] hover:text-[#091b36]"
                key={fabric}
              >
                <input
                  checked={checked}
                  className="size-4 shrink-0 rounded border-[#c3c3c3] accent-[#2796b4]"
                  onChange={() => onToggleFabric(fabric)}
                  type="checkbox"
                />
                <span>{fabric}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Availability & Tags */}
      <div className="flex flex-col gap-3 border-t border-[#e2e8f0] pt-5">
        <h3 className="text-[13px] font-bold text-[#091b36]">
          Availability &amp; Edits
        </h3>

        <button
          aria-pressed={inStockOnly}
          className="flex w-full items-center justify-between rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[13px] font-medium text-[#091b36]"
          onClick={onToggleInStock}
          type="button"
        >
          <span>In Stock Only</span>
          <span
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
              inStockOnly ? "bg-[#2796b4]" : "bg-[#cbd5e1]"
            }`}
          >
            <span
              className={`inline-block size-3.5 rounded-full bg-white transition-transform ${
                inStockOnly ? "translate-x-[18px]" : "translate-x-[3px]"
              }`}
            />
          </span>
        </button>

        <div className="flex flex-wrap gap-1.5">
          {SHOP_TAGS.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                aria-pressed={active}
                className={`rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                  active
                    ? "border-[#091b36] bg-[#091b36] text-white"
                    : "border-[#c3c3c3] bg-white text-[#404752] hover:border-[#091b36]"
                }`}
                key={tag}
                onClick={() => onToggleTag(tag)}
                type="button"
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
