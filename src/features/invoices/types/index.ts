export type InvoiceStatus = "draft" | "pending" | "paid";

export interface IInvoice {
  id: string;
  createdAt: string;
  paymentDue: string;
  description: string;
  paymentTerms: number;
  clientName: string;
  clientEmail: string;
  status: InvoiceStatus;
  senderAddress: IAddress;
  clientAddress: IAddress;
  items: IItem[];
  total: number;
}

export interface IAddress {
  street: string;
  city: string;
  postCode: string;
  country: string;
}

export interface IItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export type FilterOptions = {
  draft: boolean;
  pending: boolean;
  paid: boolean;
};

export type SortField = "createdAt" | "paymentDue" | "total" | "clientName";
export type SortOrder = "asc" | "desc";

export interface SortOptions {
  field: SortField;
  order: SortOrder;
}

export interface AmountRange {
  min?: number;
  max?: number;
}

export interface AdvancedFilterOptions extends FilterOptions {
  search?: string;
  amountRange?: AmountRange;
  sort?: SortOptions;
}

export type BatchAction = "markAsPaid" | "markAsPending" | "delete";
