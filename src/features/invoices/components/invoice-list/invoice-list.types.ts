import { IInvoice } from "../../types";

export type InvoiceListProps = {
  invoices: IInvoice[];
  selectedIds: string[];
  showSelection: boolean;
  onToggleSelection: (id: string) => void;
  onSelectAll: () => void;
  onViewInvoice: (id: string) => void;
};
