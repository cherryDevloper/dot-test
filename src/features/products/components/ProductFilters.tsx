import { FilterChips, NumberRangeFilter, TableSearch, TableToolbar } from '@components/table';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  STATUS_LABELS,
} from '@features/products/types/product';
import type {
  FilterParams,
  ProductCategory,
  ProductStatus,
} from '@features/products/types/product';
import { formatPrice, formatWeight } from '@features/products/utils/formatters';
import { Dropdown, MultiSelectDropdown, Button } from '@components/ui';

const statusOptions = [
  { value: '' as const, label: 'همه وضعیت‌ها' },
  ...PRODUCT_STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] })),
];

const categoryOptions = PRODUCT_CATEGORIES.map((c) => ({ value: c, label: c }));

const filterControlClass = 'min-w-0 w-full';

function formatPriceRangeLabel(min?: number, max?: number): string {
  if (min != null && max != null) return `${formatPrice(min)} – ${formatPrice(max)}`;
  if (min != null) return `از ${formatPrice(min)}`;
  if (max != null) return `تا ${formatPrice(max)}`;
  return '';
}

function formatWeightRangeLabel(min?: number, max?: number): string {
  if (min != null && max != null) return `${formatWeight(min)} – ${formatWeight(max)}`;
  if (min != null) return `از ${formatWeight(min)}`;
  if (max != null) return `تا ${formatWeight(max)}`;
  return '';
}

interface ProductFiltersProps {
  filters: FilterParams;
  searchInput: string;
  onSearchChange: (value: string) => void;
  status: ProductStatus | '' | undefined;
  onStatusChange: (status: ProductStatus | '') => void;
  categories: ProductCategory[];
  onCategoriesChange: (categories: ProductCategory[]) => void;
  onPriceRangeChange: (range: { min?: number; max?: number }) => void;
  onWeightRangeChange: (range: { min?: number; max?: number }) => void;
  onClearFilters: () => void;
}

export function ProductFilters({
  filters,
  searchInput,
  onSearchChange,
  status,
  onStatusChange,
  categories,
  onCategoriesChange,
  onPriceRangeChange,
  onWeightRangeChange,
  onClearFilters,
}: ProductFiltersProps) {
  const hasActiveFilters = Boolean(
    filters.q ||
    filters.status ||
    (filters.categories?.length ?? 0) > 0 ||
    filters.minPrice != null ||
    filters.maxPrice != null ||
    filters.minWeight != null ||
    filters.maxWeight != null,
  );

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [];

  if (filters.q) {
    activeChips.push({
      key: 'q',
      label: `جستجو: ${filters.q}`,
      onRemove: () => onSearchChange(''),
    });
  }
  if (filters.status) {
    activeChips.push({
      key: 'status',
      label: `وضعیت: ${STATUS_LABELS[filters.status]}`,
      onRemove: () => onStatusChange(''),
    });
  }
  filters.categories?.forEach((cat) => {
    activeChips.push({
      key: `category-${cat}`,
      label: `دسته: ${cat}`,
      onRemove: () => onCategoriesChange(categories.filter((c) => c !== cat)),
    });
  });

  if (filters.minPrice != null || filters.maxPrice != null) {
    activeChips.push({
      key: 'price-range',
      label: `قیمت: ${formatPriceRangeLabel(filters.minPrice, filters.maxPrice)}`,
      onRemove: () => onPriceRangeChange({}),
    });
  }

  if (filters.minWeight != null || filters.maxWeight != null) {
    activeChips.push({
      key: 'weight-range',
      label: `وزن: ${formatWeightRangeLabel(filters.minWeight, filters.maxWeight)}`,
      onRemove: () => onWeightRangeChange({}),
    });
  }

  return (
    <TableToolbar>
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))_auto] xl:items-center">
          <TableSearch
            value={searchInput}
            onChange={onSearchChange}
            placeholder="جستجوی محصول یا SKU..."
            className="sm:col-span-2 xl:col-span-1"
          />

          <Dropdown
            value={status ?? ''}
            onChange={(v) => onStatusChange(v as ProductStatus | '')}
            options={statusOptions}
            placeholder="همه وضعیت‌ها"
            className={filterControlClass}
          />

          <MultiSelectDropdown
            values={categories}
            onChange={onCategoriesChange}
            options={categoryOptions}
            placeholder="همه دسته‌بندی‌ها"
            className={filterControlClass}
          />

          <NumberRangeFilter
            placeholder="قیمت"
            min={filters.minPrice}
            max={filters.maxPrice}
            onChange={onPriceRangeChange}
            formatSummary={formatPriceRangeLabel}
            minAriaLabel="حداقل قیمت"
            maxAriaLabel="حداکثر قیمت"
            className={filterControlClass}
          />

          <NumberRangeFilter
            placeholder="وزن"
            min={filters.minWeight}
            max={filters.maxWeight}
            onChange={onWeightRangeChange}
            allowDecimal
            decimals={1}
            formatSummary={formatWeightRangeLabel}
            minAriaLabel="حداقل وزن"
            maxAriaLabel="حداکثر وزن"
            className={filterControlClass}
          />

          {hasActiveFilters && (
            <Button
              variant="secondary"
              onClick={onClearFilters}
              className="h-10 w-full whitespace-nowrap !px-3 text-sm sm:col-span-2 xl:col-span-1 xl:w-auto"
            >
              پاک کردن فیلترها
            </Button>
          )}
        </div>

        <FilterChips chips={activeChips} />
      </div>
    </TableToolbar>
  );
}
