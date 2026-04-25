import clsx from "clsx";
import { Icon, Checkbox } from "@/components";
import { Status } from "@/features/invoices";
import { toCurrency, toPaymentDate } from "./invoice-list-item.utils";
import { type InvoiceListItemProps } from "./invoice-list-item.types";
import styles from "./invoice-list-item.module.scss";

export const InvoiceListItem = (props: InvoiceListItemProps) => {
  const { invoice, isSelected, showSelection, onSelect, onView } = props;
  const { id, paymentDue, clientName, status, total } = invoice;

  const handleRowClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const isCheckboxClick =
      target.closest('[data-checkbox="true"]') !== null;

    if (isCheckboxClick) {
      e.stopPropagation();
      onSelect(id);
    } else {
      onView(id);
    }
  };

  return (
    <div
      tabIndex={0}
      className={clsx(styles.invoice_list_item, {
        [styles.selected]: isSelected,
      })}
      onClick={handleRowClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onView(id);
        }
      }}
    >
      {showSelection && (
        <div
          className={styles.checkbox_container}
          data-checkbox="true"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(id);
          }}
        >
          <Checkbox
            label=""
            checked={isSelected}
            onChange={() => onSelect(id)}
            className={styles.checkbox}
          />
        </div>
      )}

      <h2 className={styles.id}>{id}</h2>

      <p className={styles.payment_due}>
        {paymentDue ? `Due ${toPaymentDate(paymentDue)}` : "TBD..."}
      </p>

      <p className={styles.client_name}>{clientName || "TBD..."}</p>

      <p className={styles.total}>{toCurrency(total)}</p>

      <Status
        className={styles.status}
        name={status as "paid" | "pending" | "draft"}
      />

      <Icon name="arrow-right" className={styles.arrow_right_icon} />
    </div>
  );
};
