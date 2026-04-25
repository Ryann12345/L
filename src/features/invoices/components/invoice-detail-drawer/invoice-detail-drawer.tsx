import { useState } from "react";
import {
  Button,
  Drawer,
  Icon,
  Modal,
  LoadingView,
} from "@/components";
import {
  Status,
  InvoiceTableItems,
  stringToDate,
} from "@/features/invoices";
import { dateFormatter } from "@/lib";
import { type InvoiceDetailDrawerProps } from "./invoice-detail-drawer.types";
import styles from "./invoice-detail-drawer.module.scss";

export const InvoiceDetailDrawer = (props: InvoiceDetailDrawerProps) => {
  const {
    invoice,
    open,
    onClose,
    onEdit,
    onDelete,
    onMarkAsPaid,
    onMarkAsPending,
    isLoading = false,
  } = props;

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (!invoice) return null;

  const handleDeleteConfirm = () => {
    onDelete(invoice);
    setShowDeleteModal(false);
    onClose();
  };

  return (
    <>
      <Drawer open={open} onOutsideClick={onClose} position="right">
        <div className={styles.drawer_content}>
          {isLoading ? (
            <div className={styles.loading_container}>
              <LoadingView text="加载中..." />
            </div>
          ) : (
            <>
              <div className={styles.header}>
                <button
                  className={styles.close_btn}
                  onClick={onClose}
                  aria-label="关闭"
                >
                  <Icon name="arrow-left" />
                  <span>返回列表</span>
                </button>
              </div>

              <div className={styles.status_bar}>
                <div className={styles.status_info}>
                  <span className={styles.status_label}>状态</span>
                  <Status
                    name={invoice.status as "paid" | "pending" | "draft"}
                  />
                </div>

                <div className={styles.actions}>
                  <Button
                    variant="secondary"
                    onClick={() => onEdit(invoice)}
                    size="small"
                  >
                    编辑
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => setShowDeleteModal(true)}
                    size="small"
                  >
                    删除
                  </Button>
                  {invoice.status === "pending" && (
                    <Button
                      onClick={() => onMarkAsPaid(invoice)}
                      size="small"
                    >
                      标记为已付款
                    </Button>
                  )}
                  {invoice.status === "paid" && (
                    <Button
                      variant="secondary"
                      onClick={() => onMarkAsPending(invoice)}
                      size="small"
                    >
                      标记为待付款
                    </Button>
                  )}
                </div>
              </div>

              <div className={styles.content}>
                <div className={styles.invoice_header}>
                  <div className={styles.id_section}>
                    <p className={styles.id}>
                      <span className={styles.hashtag}>#</span>
                      {invoice.id}
                    </p>
                    <p className={styles.description}>{invoice.description}</p>
                  </div>

                  <div className={styles.sender_address}>
                    <p>{invoice.senderAddress.street}</p>
                    <p>{invoice.senderAddress.city}</p>
                    <p>{invoice.senderAddress.postCode}</p>
                    <p>{invoice.senderAddress.country}</p>
                  </div>
                </div>

                <div className={styles.invoice_details}>
                  <div className={styles.detail_row}>
                    <div className={styles.detail_item}>
                      <p className={styles.detail_label}>发票日期</p>
                      <p className={styles.detail_value}>
                        {invoice.createdAt
                          ? dateFormatter.format(stringToDate(invoice.createdAt))
                          : "待定"}
                      </p>
                    </div>

                    <div className={styles.detail_item}>
                      <p className={styles.detail_label}>付款到期日</p>
                      <p className={styles.detail_value}>
                        {invoice.paymentDue
                          ? dateFormatter.format(stringToDate(invoice.paymentDue))
                          : "待定"}
                      </p>
                    </div>
                  </div>

                  <div className={styles.detail_row}>
                    <div className={styles.detail_item}>
                      <p className={styles.detail_label}>账单寄送至</p>
                      <p className={styles.detail_value_highlight}>
                        {invoice.clientName}
                      </p>
                      <div className={styles.client_address}>
                        <p>{invoice.clientAddress.street}</p>
                        <p>{invoice.clientAddress.city}</p>
                        <p>{invoice.clientAddress.postCode}</p>
                        <p>{invoice.clientAddress.country}</p>
                      </div>
                    </div>

                    <div className={styles.detail_item}>
                      <p className={styles.detail_label}>发送至</p>
                      <p className={styles.detail_value_highlight}>
                        {invoice.clientEmail}
                      </p>
                    </div>
                  </div>
                </div>

                {invoice.items && invoice.items.length > 0 && (
                  <InvoiceTableItems
                    items={invoice.items}
                    total={invoice.total}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </Drawer>

      <Modal
        open={showDeleteModal}
        onClickOutside={() => setShowDeleteModal(false)}
      >
        <div className={styles.modal_container}>
          <h2 className={styles.modal_title}>确认删除</h2>
          <p className={styles.modal_message}>
            确定要删除发票 <span className={styles.modal_invoice_id}>#{invoice.id}</span> 吗？此操作无法撤销。
          </p>
          <div className={styles.modal_actions}>
            <Button
              variant="secondary"
              onClick={() => setShowDeleteModal(false)}
            >
              取消
            </Button>
            <Button variant="danger" onClick={handleDeleteConfirm}>
              删除
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
