import { FilterChips, TableSearch, TableToolbar } from '@components/table';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  STATUS_LABELS,
} from '@features/products/types/product';
import type { FilterParams, ProductCategory, ProductStatus } from '@features/products/types/product';
import { Dropdown, MultiSelectDropdown, Button } from '@components/ui';

const statusOptions = [
  { value: '' as const, label: 'همه وضعیت‌ها' },
  ...PRODUCT_STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] })),
];

const categoryOptions = PRODUCT_CATEGORIES.map((c) => ({ value: c, label: c }));

interface ProductFiltersProps {
  filters: FilterParams;
  searchInput: string;
  onSearchChange: (value: string) => void;
  status: ProductStatus | '' | undefined;
  onStatusChange: (status: ProductStatus | '') => void;
  categories: ProductCategory[];
  onCategoriesChange: (categories: ProductCategory[]) => void;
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
  onClearFilters,
}: ProductFiltersProps) {
  const hasActiveFilters = Boolean(
    filters.q || filters.status || (filters.categories?.length ?? 0) > 0,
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

  return (
    <TableToolbar>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <TableSearch
          value={searchInput}
          onChange={onSearchChange}
          placeholder="جستجوی محصول یا SKU..."
        />

        <div className="grid grid-cols-1 gap-2 sm:flex sm:items-center">
          <Dropdown
            value={status ?? ''}
            onChange={(v) => onStatusChange(v as ProductStatus | '')}
            options={statusOptions}
            placeholder="همه وضعیت‌ها"
            className="w-full sm:min-w-[150px]"
          />

          <MultiSelectDropdown
            values={categories}
            onChange={onCategoriesChange}
            options={categoryOptions}
            placeholder="همه دسته‌بندی‌ها"
          />
        </div>

        {hasActiveFilters && (
          <Button
            variant="secondary"
            onClick={onClearFilters}
            className="w-full !px-2.5 !py-1.5 sm:w-auto"
          >
            پاک کردن فیلترها
          </Button>
        )}
      </div>

      <FilterChips chips={activeChips} className="pt-2" />
    </TableToolbar>
  );
}
