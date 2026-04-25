import { invoices } from "../../data";
import {
  AdvancedFilterOptions,
  FilterOptions,
  IInvoice,
  SortField,
  SortOrder,
} from "../../types";

const key = "invoices";

export const getInvoicesFromStorage = (): IInvoice[] =>
  JSON.parse(localStorage.getItem(key) || "null") || invoices;

export const updateInvoicesInStorage = (invoices: IInvoice[]) =>
  localStorage.setItem(key, JSON.stringify(invoices));

export const filterInvoicesByStatus = (
  invoices: IInvoice[],
  options: FilterOptions
) => {
  const { draft, paid, pending } = options;

  if (!draft && !paid && !pending) return invoices;

  return invoices.filter((invoice) => options[invoice.status]);
};

export const filterInvoicesBySearch = (
  invoices: IInvoice[],
  searchTerm: string
) => {
  if (!searchTerm || searchTerm.trim() === "") return invoices;

  const term = searchTerm.toLowerCase().trim();

  return invoices.filter((invoice) => {
    return (
      invoice.id.toLowerCase().includes(term) ||
      invoice.clientName.toLowerCase().includes(term) ||
      invoice.clientEmail.toLowerCase().includes(term) ||
      invoice.description.toLowerCase().includes(term) ||
      invoice.items.some((item) => item.name.toLowerCase().includes(term))
    );
  });
};

export const filterInvoicesByAmountRange = (
  invoices: IInvoice[],
  min?: number,
  max?: number
) => {
  if (min === undefined && max === undefined) return invoices;

  return invoices.filter((invoice) => {
    if (min !== undefined && invoice.total < min) return false;
    if (max !== undefined && invoice.total > max) return false;
    return true;
  });
};

export const sortInvoices = (
  invoices: IInvoice[],
  field: SortField,
  order: SortOrder
) => {
  const sorted = [...invoices].sort((a, b) => {
    let comparison = 0;

    switch (field) {
      case "createdAt":
        comparison =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      case "paymentDue":
        comparison =
          new Date(a.paymentDue).getTime() - new Date(b.paymentDue).getTime();
        break;
      case "total":
        comparison = a.total - b.total;
        break;
      case "clientName":
        comparison = a.clientName.localeCompare(b.clientName);
        break;
    }

    return order === "asc" ? comparison : -comparison;
  });

  return sorted;
};

export const filterInvoices = (
  invoices: IInvoice[],
  options: AdvancedFilterOptions
) => {
  let result = [...invoices];

  result = filterInvoicesByStatus(result, options);

  if (options.search) {
    result = filterInvoicesBySearch(result, options.search);
  }

  if (options.amountRange) {
    result = filterInvoicesByAmountRange(
      result,
      options.amountRange.min,
      options.amountRange.max
    );
  }

  if (options.sort) {
    result = sortInvoices(result, options.sort.field, options.sort.order);
  }

  return result;
};

const generateNumber = (start: number, end: number) => {
  return Math.floor(Math.random() * (end + 1 - start)) + start;
};

export const generateID = () => {
  const randomNumbers = Math.floor(Math.random() * 10000);
  const n = String(randomNumbers).padStart(4, "0");
  const firstLetter = String.fromCharCode(generateNumber(65, 90));
  const secondLetter = String.fromCharCode(generateNumber(65, 90));

  return firstLetter + secondLetter + n;
};
