import { IInvoice } from "../../types";

export type InvoiceListItemProps = {
  invoice: IInvoice;
  isSelected: boolean;
  showSelection: boolean;
  onSelect: (id: string) => void;
  onView: (id: string) => void;
};
