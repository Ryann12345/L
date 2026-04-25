import { AdvancedFilterOptions, SortField, SortOrder } from "../../types";

export interface FilterChangeHandlers {
  onStatusChange: (status: string, value: boolean) => void;
  onSearchChange: (value: string) => void;
  onAmountRangeChange: (min?: number, max?: number) => void;
  onSortChange: (field: SortField, order: SortOrder) => void;
  onReset: () => void;
}

export type FilterProps = {
  open?: boolean;
  options: AdvancedFilterOptions;
  handlers: FilterChangeHandlers;
  onClick: (val: boolean) => void;
};
