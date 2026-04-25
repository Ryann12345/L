import { AdvancedFilterOptions, SortField, SortOrder } from "@/features/invoices";

const stringToBoolean = (str: string) => str === "true";

const parseNumber = (str: string | null): number | undefined => {
  if (str === null) return undefined;
  const num = parseFloat(str);
  return isNaN(num) ? undefined : num;
};

const parseSortField = (str: string | null): SortField => {
  const validFields: SortField[] = ["createdAt", "paymentDue", "total", "clientName"];
  if (str && validFields.includes(str as SortField)) {
    return str as SortField;
  }
  return "createdAt";
};

const parseSortOrder = (str: string | null): SortOrder => {
  if (str === "asc" || str === "desc") {
    return str as SortOrder;
  }
  return "desc";
};

export const extractQueryStringValues = (url: URLSearchParams): AdvancedFilterOptions => {
  const draft = stringToBoolean(url.get("draft") || "false");
  const pending = stringToBoolean(url.get("pending") || "false");
  const paid = stringToBoolean(url.get("paid") || "false");
  const search = url.get("search") || "";
  const minAmount = parseNumber(url.get("minAmount"));
  const maxAmount = parseNumber(url.get("maxAmount"));
  const sortField = parseSortField(url.get("sortField"));
  const sortOrder = parseSortOrder(url.get("sortOrder"));

  const result: AdvancedFilterOptions = {
    draft,
    pending,
    paid,
  };

  if (search) {
    result.search = search;
  }

  if (minAmount !== undefined || maxAmount !== undefined) {
    result.amountRange = {};
    if (minAmount !== undefined) result.amountRange.min = minAmount;
    if (maxAmount !== undefined) result.amountRange.max = maxAmount;
  }

  if (sortField || sortOrder) {
    result.sort = {
      field: sortField,
      order: sortOrder,
    };
  }

  return result;
};

export const buildQueryString = (filters: AdvancedFilterOptions): string => {
  const params = new URLSearchParams();

  params.set("draft", String(filters.draft));
  params.set("pending", String(filters.pending));
  params.set("paid", String(filters.paid));

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.amountRange) {
    if (filters.amountRange.min !== undefined) {
      params.set("minAmount", String(filters.amountRange.min));
    }
    if (filters.amountRange.max !== undefined) {
      params.set("maxAmount", String(filters.amountRange.max));
    }
  }

  if (filters.sort) {
    params.set("sortField", filters.sort.field);
    params.set("sortOrder", filters.sort.order);
  }

  return params.toString();
};
