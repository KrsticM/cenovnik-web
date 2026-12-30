"use client";

import { memo, useCallback, useState } from "react";
import type { CatalogItem } from "@/lib/services/products";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { InfiniteScrollSentinel } from "./InfiniteScrollSentinel";
import { GRID_CLASSES } from "@/lib/gridClasses";
import { useGridColumns } from "../hooks/useGridColumns";
import { GridAdRow } from "./GridAdRow";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gridAdSize, ROWS_BETWEEN_ADS, withAdRows } from "@/lib/ads";
import { cn } from "@/lib/utils";
import { PRODUCTS_PER_PAGE } from "../config";

interface ProductGridProps {
  items: CatalogItem[];
  showSkeleton: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  endLabel: string;
  onReset: () => void;
  onOpenProduct: (productId: string, trigger: HTMLElement) => void;
  showAds: boolean;
  onPremium?: (trigger: HTMLElement) => void;
}

function ProductGridComponent({
  items,
  showSkeleton,
  isLoadingMore,
  hasMore,
  onLoadMore,
  endLabel,
  onReset,
  onOpenProduct,
  showAds,
  onPremium,
}: ProductGridProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const columns = useGridColumns();
  const adSize = gridAdSize(useMediaQuery("(min-width: 768px)"));
  // Ad rows stay through a reload, so the loading grid holds as many places as the page it replaces.
  const [settledCount, setSettledCount] = useState(0);
  if (!showSkeleton && settledCount !== items.length) setSettledCount(items.length);
  const reloadCount = Math.min(settledCount, PRODUCTS_PER_PAGE);

  // Moving an ad in the DOM reloads its iframe, so its place is fixed once shown; dense flow keeps rows full.
  const [fixedColumns, setFixedColumns] = useState<number | null>(null);
  const adColumns = fixedColumns ?? columns;
  const hasAdRows = showAds && (showSkeleton ? reloadCount : items.length) >= adColumns * ROWS_BETWEEN_ADS;
  if (hasAdRows && fixedColumns === null) setFixedColumns(columns);
  if (!hasAdRows && fixedColumns !== null) setFixedColumns(null);

  // While more is loading, fill the gaps in the last row and add one full row of placeholders.
  const placeholderCount = hasMore ? ((columns - (items.length % columns)) % columns) + columns : 0;

  const handleExpandedChange = useCallback((productId: string, expanded: boolean) => {
    setExpandedId((current) => (expanded ? productId : current === productId ? null : current));
  }, []);

  if (!showSkeleton && items.length === 0 && !hasMore) {
    return (
      <EmptyState
        variant="card"
        illustration="no-results"
        title="Nema proizvoda za ove filtere."
        description="Probaj širi cenovni opseg ili prikaži cene iz svih marketa."
        action={
          <Button variant="sage" size="pill-md" onClick={onReset} className="hover:bg-sage-dark">
            Prikaži sve proizvode
          </Button>
        }
      />
    );
  }

  const cells = showSkeleton ? Array.from({ length: reloadCount }, () => null) : items;
  const skeletonCount = showSkeleton ? Math.max(8 - reloadCount, 0) : placeholderCount;

  return (
    <div>
      <div
        className={cn(GRID_CLASSES, "grid-flow-row-dense")}
        aria-busy={showSkeleton || isLoadingMore}
        aria-label={showSkeleton ? "Učitavanje proizvoda" : undefined}
      >
        {withAdRows<CatalogItem | null>(cells, adColumns, showAds).map((entry, position) => {
          if (entry.kind === "ad") {
            return (
              <GridAdRow
                key={`ad-${entry.index}`}
                size={adSize}
                onPremium={entry.index === 0 ? onPremium : undefined}
              />
            );
          }
          if (!entry.item) return <ProductCardSkeleton key={`loading-${position}`} />;
          const { product, price, regularPrice, isDeal } = entry.item;
          return (
            <ProductCard
              key={product.id}
              product={product}
              price={price}
              regularPrice={regularPrice}
              isDeal={isDeal}
              expanded={expandedId === product.id}
              onExpandedChange={(expanded) => handleExpandedChange(product.id, expanded)}
              onOpen={onOpenProduct}
            />
          );
        })}
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={`placeholder-${i}`} />
        ))}
      </div>

      {!showSkeleton && (
        <InfiniteScrollSentinel
          onIntersect={onLoadMore}
          hasMore={hasMore}
          isLoading={isLoadingMore}
          endLabel={endLabel}
        />
      )}
    </div>
  );
}

export const ProductGrid = memo(ProductGridComponent);
