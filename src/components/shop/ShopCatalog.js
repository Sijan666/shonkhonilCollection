"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import ProductCard from "../sections/ProductCard";
import Button from "../ui/Button";
import Container from "../ui/Container";
import inter from "../ui/inter";
import FilterSidebar from "./FilterSidebar";
import ProductListCard from "./ProductListCard";
import QuickViewModal from "./QuickViewModal";
import {
  PRICE_BRACKETS,
  SHOP_CATEGORIES,
  SHOP_ICONS,
  SHOP_PRODUCTS,
  SORT_OPTIONS,
} from "./shopData";

const ITEMS_PER_PAGE = 9;

function LayoutGridIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
    >
      <rect height="7" rx="1.5" width="7" x="3" y="3" />
      <rect height="7" rx="1.5" width="7" x="14" y="3" />
      <rect height="7" rx="1.5" width="7" x="14" y="14" />
      <rect height="7" rx="1.5" width="7" x="3" y="14" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
    >
      <line x1="8" x2="21" y1="6" y2="6" />
      <line x1="8" x2="21" y1="12" y2="12" />
      <line x1="8" x2="21" y1="18" y2="18" />
      <circle cx="4" cy="6" fill="currentColor" r="1" stroke="none" />
      <circle cx="4" cy="12" fill="currentColor" r="1" stroke="none" />
      <circle cx="4" cy="18" fill="currentColor" r="1" stroke="none" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
    >
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
      <circle cx="8" cy="6" fill="currentColor" r="2" />
      <circle cx="16" cy="12" fill="currentColor" r="2" />
      <circle cx="10" cy="18" fill="currentColor" r="2" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function getPageWindow(current, total) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [1];
  if (current > 3) pages.push("...");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

export default function ShopCatalog() {
  const toolbarRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBracket, setSelectedBracket] = useState(null);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedFabrics, setSelectedFabrics] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState("Featured");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState([]);
  const [addedItems, setAddedItems] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedBracket(null);
    setMaxPrice(10000);
    setSelectedFabrics([]);
    setInStockOnly(false);
    setSelectedTags([]);
    setCurrentPage(1);
  };

  const categoryCounts = useMemo(() => {
    const counts = { All: SHOP_PRODUCTS.length };
    SHOP_CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = SHOP_PRODUCTS.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const bracketObj = PRICE_BRACKETS.find((b) => b.id === selectedBracket);

    const list = SHOP_PRODUCTS.filter((product) => {
      if (query) {
        const searchable = [
          product.title,
          product.fabric,
          product.category,
          ...product.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }

      if (bracketObj) {
        if (
          product.priceValue < bracketObj.min ||
          product.priceValue > bracketObj.max
        ) {
          return false;
        }
      } else if (product.priceValue > maxPrice) {
        return false;
      }

      if (
        selectedFabrics.length > 0 &&
        !selectedFabrics.includes(product.fabric)
      ) {
        return false;
      }

      if (inStockOnly && !product.inStock) {
        return false;
      }

      if (
        selectedTags.length > 0 &&
        !selectedTags.some((tag) => product.tags.includes(tag))
      ) {
        return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.priceValue - b.priceValue;
      if (sortBy === "Price: High to Low") return b.priceValue - a.priceValue;
      if (sortBy === "Newest First") return b.createdOrder - a.createdOrder;
      if (sortBy === "Top Rated") return Number(b.rating) - Number(a.rating);
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedBracket,
    maxPrice,
    selectedFabrics,
    inStockOnly,
    selectedTags,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const activeChips = useMemo(() => {
    const chips = [];
    if (searchQuery.trim()) {
      chips.push({
        id: "search",
        label: `Search: "${searchQuery.trim()}"`,
        onRemove: () => {
          setSearchQuery("");
          setCurrentPage(1);
        },
      });
    }
    if (selectedCategory !== "All") {
      chips.push({
        id: `cat-${selectedCategory}`,
        label: selectedCategory,
        onRemove: () => {
          setSelectedCategory("All");
          setCurrentPage(1);
        },
      });
    }
    if (selectedBracket) {
      const bracket = PRICE_BRACKETS.find((b) => b.id === selectedBracket);
      if (bracket) {
        chips.push({
          id: `bracket-${bracket.id}`,
          label: bracket.label,
          onRemove: () => {
            setSelectedBracket(null);
            setCurrentPage(1);
          },
        });
      }
    } else if (maxPrice < 10000) {
      chips.push({
        id: "max-price",
        label: `Up to ৳${maxPrice.toLocaleString("en-US")}`,
        onRemove: () => {
          setMaxPrice(10000);
          setCurrentPage(1);
        },
      });
    }
    selectedFabrics.forEach((fabric) => {
      chips.push({
        id: `fabric-${fabric}`,
        label: fabric,
        onRemove: () => {
          setSelectedFabrics((prev) => prev.filter((f) => f !== fabric));
          setCurrentPage(1);
        },
      });
    });
    if (inStockOnly) {
      chips.push({
        id: "in-stock",
        label: "In Stock Only",
        onRemove: () => {
          setInStockOnly(false);
          setCurrentPage(1);
        },
      });
    }
    selectedTags.forEach((tag) => {
      chips.push({
        id: `tag-${tag}`,
        label: tag,
        onRemove: () => {
          setSelectedTags((prev) => prev.filter((t) => t !== tag));
          setCurrentPage(1);
        },
      });
    });
    return chips;
  }, [
    searchQuery,
    selectedCategory,
    selectedBracket,
    maxPrice,
    selectedFabrics,
    inStockOnly,
    selectedTags,
  ]);

  const toggleWishlist = (id) => {
    setWishlisted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (id) => {
    setAddedItems((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const progressPercent =
    filteredProducts.length === 0
      ? 0
      : Math.round((paginatedProducts.length / filteredProducts.length) * 100);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    toolbarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main
      className={`${inter} min-h-screen overflow-x-clip bg-[#fdfdfd] pb-12`}
    >
      {/* Luxury Breadcrumb Header Banner */}
      <section className="relative isolate overflow-hidden rounded-b-[28px] bg-[#091b36] pt-[124px] pb-7 text-white shadow-[0_12px_32px_rgba(9,27,54,0.16)] sm:pt-[132px] md:rounded-b-[40px] md:pt-[104px] md:pb-9 xl:pt-[124px]">
        <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#2796b4]/20 blur-3xl" />
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <nav
            aria-label="Breadcrumb"
            className="mb-2.5 flex items-center gap-2 text-[12px] font-medium text-[#cbd5e1]"
          >
            <Link className="transition-colors hover:text-[#62d4ff]" href="/">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#62d4ff]">Shop</span>
          </nav>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <h1 className="break-words text-[26px] font-bold leading-tight tracking-[-0.5px] text-white sm:text-[34px] lg:text-[40px]">
                All Collections
              </h1>
              <p className="mt-1 max-w-xl break-words text-[12px] leading-[18px] text-[#cbd5e1] sm:text-[14px] sm:leading-5">
                Bespoke Bangladeshi heirloom weaves, summer lawn ensembles, and
                festive couture crafted for timeless elegance.
              </p>
            </div>
            <p className="w-fit shrink-0 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold text-[#e2e8f0] backdrop-blur-md sm:text-[12px]">
              Showing {paginatedProducts.length} of {filteredProducts.length}{" "}
              designs
            </p>
          </div>
        </Container>
      </section>

      {/* Main Shop Content */}
      <Container className="mt-5 !px-3.5 sm:mt-7 md:!px-4 lg:!px-0">
        {/* Clean Single-Row Action Toolbar */}
        <div
          className="flex scroll-mt-24 items-center justify-between gap-2 rounded-2xl border border-[#e2e8f0] bg-white p-2.5 shadow-[0_4px_20px_-6px_rgba(9,27,54,0.06)] sm:p-3.5"
          ref={toolbarRef}
        >
          {/* Mobile Filters Trigger (<lg) */}
          <button
            className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#091b36] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#112a4d] sm:px-3.5 sm:text-sm lg:hidden"
            onClick={() => setMobileDrawerOpen(true)}
            type="button"
          >
            <SlidersIcon />
            <span>Filters</span>
            {activeChips.length > 0 && (
              <span className="flex size-4 items-center justify-center rounded-full bg-[#2796b4] text-[10px] font-bold text-white">
                {activeChips.length}
              </span>
            )}
          </button>

          {/* Compact Desktop Search Input (md+) */}
          <label className="hidden md:block md:w-64 lg:w-80">
            <span className="sr-only">Search designs, fabrics, or tags</span>
            <input
              className="h-10 w-full rounded-xl border border-[#c3c3c3] bg-[#fdfdfd] px-3.5 text-sm text-[#091b36] placeholder:text-[#717783] focus-visible:border-[#2796b4] focus-visible:outline-none"
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search design, fabric, or edit..."
              type="search"
              value={searchQuery}
            />
          </label>

          {/* Right Controls: Sort + Grid/List View Switcher */}
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
            <select
              aria-label="Sort products"
              className="h-10 min-w-0 max-w-[148px] flex-1 rounded-xl border border-[#c3c3c3] bg-white px-2.5 text-xs font-semibold text-[#091b36] focus-visible:border-[#2796b4] focus-visible:outline-none sm:max-w-[190px] sm:flex-none sm:px-3 sm:text-sm"
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              value={sortBy}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <div
              aria-label="View mode"
              className="flex h-10 shrink-0 items-center rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-0.5"
              role="group"
            >
              <button
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`flex h-full w-9 items-center justify-center rounded-[10px] transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#091b36] text-white shadow-xs"
                    : "text-[#64748b] hover:text-[#091b36]"
                }`}
                onClick={() => setViewMode("grid")}
                type="button"
              >
                <LayoutGridIcon />
              </button>
              <button
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`flex h-full w-9 items-center justify-center rounded-[10px] transition-colors ${
                  viewMode === "list"
                    ? "bg-[#091b36] text-white shadow-xs"
                    : "text-[#64748b] hover:text-[#091b36]"
                }`}
                onClick={() => setViewMode("list")}
                type="button"
              >
                <ListIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                className="flex items-center gap-1.5 rounded-full border border-[#2796b4]/30 bg-[#f0f9ff] px-3 py-1 text-[12px] font-medium text-[#091b36] transition-colors hover:border-[#2796b4]"
                key={chip.id}
                onClick={chip.onRemove}
                type="button"
              >
                <span>{chip.label}</span>
                <span aria-hidden="true" className="text-[#2796b4]">
                  ×
                </span>
              </button>
            ))}
            <button
              className="px-2 py-1 text-[12px] font-semibold text-[#ba1a1a] underline-offset-2 hover:underline"
              onClick={resetAllFilters}
              type="button"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Sidebar + Product Catalog */}
        <div className="mt-5 flex items-start gap-7 sm:mt-6">
          {/* Sticky Desktop Sidebar */}
          <aside className="hidden w-64 shrink-0 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_8px_24px_-12px_rgba(9,27,54,0.08)] lg:sticky lg:top-24 lg:block">
            <FilterSidebar
              categoryCounts={categoryCounts}
              hasActiveFilters={activeChips.length > 0}
              inStockOnly={inStockOnly}
              maxPrice={maxPrice}
              onChangeMaxPrice={(value) => {
                setSelectedBracket(null);
                setMaxPrice(value);
                setCurrentPage(1);
              }}
              onClearAll={resetAllFilters}
              onSelectBracket={(bracketId) => {
                setSelectedBracket(bracketId);
                setCurrentPage(1);
              }}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              onToggleFabric={(fabric) => {
                setSelectedFabrics((prev) =>
                  prev.includes(fabric)
                    ? prev.filter((f) => f !== fabric)
                    : [...prev, fabric]
                );
                setCurrentPage(1);
              }}
              onToggleInStock={() => {
                setInStockOnly((prev) => !prev);
                setCurrentPage(1);
              }}
              onToggleTag={(tag) => {
                setSelectedTags((prev) =>
                  prev.includes(tag)
                    ? prev.filter((t) => t !== tag)
                    : [...prev, tag]
                );
                setCurrentPage(1);
              }}
              selectedBracket={selectedBracket}
              selectedCategory={selectedCategory}
              selectedFabrics={selectedFabrics}
              selectedTags={selectedTags}
            />
          </aside>

          {/* Product Grid or List */}
          <div className="min-w-0 flex-1">
            {paginatedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#c3c3c3] bg-white px-6 py-16 text-center">
                <h2 className="text-[20px] font-bold text-[#091b36]">
                  No matching designs found
                </h2>
                <p className="mt-2 max-w-md text-[13px] leading-5 text-[#64748b]">
                  Try adjusting your price range, fabric selection, or search
                  query to explore more pieces from our collection.
                </p>
                <Button
                  className="mt-5 !rounded-full !bg-[#2796b4] !px-6 !py-2.5 !text-[13px] !font-semibold !text-white"
                  onClick={resetAllFilters}
                  size="sm"
                  variant="primary"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <>
                {viewMode === "grid" ? (
                  <div className="grid auto-rows-fr grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 md:grid-cols-3">
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        icons={SHOP_ICONS}
                        isAdded={addedItems.includes(product.id)}
                        isWishlisted={wishlisted.includes(product.id)}
                        key={product.id}
                        onAddToCart={() => handleAddToCart(product.id)}
                        onQuickView={() => setQuickViewProduct(product)}
                        onToggleWishlist={() => toggleWishlist(product.id)}
                        product={product}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {paginatedProducts.map((product) => (
                      <ProductListCard
                        isAdded={addedItems.includes(product.id)}
                        isWishlisted={wishlisted.includes(product.id)}
                        key={product.id}
                        onAddToBag={() => handleAddToCart(product.id)}
                        onQuickView={() => setQuickViewProduct(product)}
                        onToggleWishlist={() => toggleWishlist(product.id)}
                        product={product}
                      />
                    ))}
                  </div>
                )}

                {/* Pagination & Progress Bar */}
                <div className="mt-8 flex flex-col items-center gap-4 border-t border-[#e2e8f0] pt-6">
                  <div className="flex w-full max-w-xs flex-col items-center gap-1.5">
                    <span className="text-[12px] font-medium text-[#64748b]">
                      Page {safePage} of {totalPages} • Showing{" "}
                      {paginatedProducts.length} of {filteredProducts.length}{" "}
                      designs
                    </span>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e2e8f0]">
                      <div
                        className="h-full rounded-full bg-[#2796b4] transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {totalPages > 1 && (
                    <nav
                      aria-label="Pagination"
                      className="flex items-center justify-center gap-1.5 sm:gap-2"
                    >
                      <button
                        aria-label="Previous page"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c3c3c3] bg-white text-[#091b36] transition-colors hover:border-[#2796b4] disabled:opacity-40 sm:h-10 sm:w-10"
                        disabled={safePage === 1}
                        onClick={() =>
                          handlePageChange(Math.max(1, safePage - 1))
                        }
                        type="button"
                      >
                        <ChevronLeftIcon />
                      </button>

                      {getPageWindow(safePage, totalPages).map((item, idx) =>
                        item === "..." ? (
                          <span
                            className="flex h-9 w-7 items-center justify-center text-xs font-medium text-[#64748b] sm:h-10 sm:w-8 sm:text-sm"
                            key={`ellipsis-${idx}`}
                          >
                            ...
                          </span>
                        ) : (
                          <button
                            aria-current={
                              safePage === item ? "page" : undefined
                            }
                            className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-medium transition-colors sm:h-10 sm:w-10 sm:text-sm ${
                              safePage === item
                                ? "bg-[#091b36] text-white"
                                : "border border-[#c3c3c3] bg-white text-[#091b36] hover:border-[#2796b4]"
                            }`}
                            key={item}
                            onClick={() => handlePageChange(item)}
                            type="button"
                          >
                            {item}
                          </button>
                        )
                      )}

                      <button
                        aria-label="Next page"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c3c3c3] bg-white text-[#091b36] transition-colors hover:border-[#2796b4] disabled:opacity-40 sm:h-10 sm:w-10"
                        disabled={safePage === totalPages}
                        onClick={() =>
                          handlePageChange(Math.min(totalPages, safePage + 1))
                        }
                        type="button"
                      >
                        <ChevronRightIcon />
                      </button>
                    </nav>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileDrawerOpen && (
        <div
          aria-label="Mobile filters"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileDrawerOpen(false)}
          role="dialog"
        >
          <div
            className="flex h-full w-full max-w-[320px] flex-col overflow-y-auto bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[14px] font-bold text-[#091b36]">
                Filter Designs
              </span>
              <button
                aria-label="Close filters"
                className="flex size-8 items-center justify-center rounded-full bg-[#f1f5f9] text-[16px] font-bold text-[#091b36]"
                onClick={() => setMobileDrawerOpen(false)}
                type="button"
              >
                ×
              </button>
            </div>

            <FilterSidebar
              categoryCounts={categoryCounts}
              hasActiveFilters={activeChips.length > 0}
              inStockOnly={inStockOnly}
              maxPrice={maxPrice}
              onChangeMaxPrice={(value) => {
                setSelectedBracket(null);
                setMaxPrice(value);
                setCurrentPage(1);
              }}
              onClearAll={resetAllFilters}
              onSelectBracket={(bracketId) => {
                setSelectedBracket(bracketId);
                setCurrentPage(1);
              }}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              onToggleFabric={(fabric) => {
                setSelectedFabrics((prev) =>
                  prev.includes(fabric)
                    ? prev.filter((f) => f !== fabric)
                    : [...prev, fabric]
                );
                setCurrentPage(1);
              }}
              onToggleInStock={() => {
                setInStockOnly((prev) => !prev);
                setCurrentPage(1);
              }}
              onToggleTag={(tag) => {
                setSelectedTags((prev) =>
                  prev.includes(tag)
                    ? prev.filter((t) => t !== tag)
                    : [...prev, tag]
                );
                setCurrentPage(1);
              }}
              selectedBracket={selectedBracket}
              selectedCategory={selectedCategory}
              selectedFabrics={selectedFabrics}
              selectedTags={selectedTags}
            />

            <Button
              className="mt-6 !h-10 !w-full !rounded-full !bg-[#2796b4] !text-[13px] !font-semibold !text-white"
              onClick={() => setMobileDrawerOpen(false)}
              size="sm"
              variant="primary"
            >
              View {filteredProducts.length} Designs
            </Button>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      <QuickViewModal
        isAdded={
          quickViewProduct ? addedItems.includes(quickViewProduct.id) : false
        }
        onAddToBag={(id) => handleAddToCart(id)}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </main>
  );
}
