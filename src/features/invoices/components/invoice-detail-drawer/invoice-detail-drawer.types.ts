import { IInvoice } from "../../types";

export interface InvoiceDetailDrawerProps {
  invoice: IInvoice | null;
  open: boolean;
  onClose: () => void;
  onEdit: (invoice: IInvoice) => void;
  onDelete: (invoice: IInvoice) => void;
  onMarkAsPaid: (invoice: IInvoice) => void;
  onMarkAsPending: (invoice: IInvoice) => void;
  isLoading?: boolean;
}
