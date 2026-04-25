import { Virtuoso } from "react-virtuoso";
import { Checkbox } from "@/components";
import { InvoiceListItem } from "@/features/invoices";
import { type InvoiceListProps } from "./invoice-list.types";
import styles from "./invoice-list.module.scss";

export const InvoiceList = (props: InvoiceListProps) => {
  const {
    invoices,
    selectedIds,
    showSelection,
    onToggleSelection,
    onSelectAll,
    onViewInvoice,
  } = props;

  const allSelected =
    invoices.length > 0 && invoices.every((inv) => selectedIds.includes(inv.id));
  const someSelected =
    invoices.some((inv) => selectedIds.includes(inv.id)) && !allSelected;

  return (
    <div className={styles.invoice_list_container}>
      <div className={styles.table_header}>
        {showSelection && (
          <div
            className={styles.checkbox_cell}
            onClick={(e) => {
              e.stopPropagation();
              onSelectAll();
            }}
          >
            <Checkbox
              label=""
              checked={allSelected}
              indeterminate={someSelected}
              onChange={() => onSelectAll()}
            />
          </div>
        )}
        <div className={styles.header_cell}>发票号</div>
        <div className={styles.header_cell}>到期日期</div>
        <div className={styles.header_cell}>客户名称</div>
        <div className={styles.header_cell}>金额</div>
        <div className={styles.header_cell}>状态</div>
        <div className={styles.header_cell}></div>
      </div>

      <Virtuoso
        className={styles.invoice_list}
        data={invoices}
        itemContent={(_, invoice) => (
          <InvoiceListItem
            key={invoice.id}
            invoice={invoice}
            isSelected={selectedIds.includes(invoice.id)}
            showSelection={showSelection}
            onSelect={onToggleSelection}
            onView={onViewInvoice}
          />
        )}
      />
    </div>
  );
};
