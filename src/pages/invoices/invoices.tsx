import { useEffect, useState, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import clsx from "clsx";
import { Icon, Button, LoadingView, Drawer } from "@/components";
import {
  Filter,
  InvoiceForm,
  InvoiceList,
  useGetInvoices,
  EmptyListMessage,
  InvoiceDetailDrawer,
  useUpdateInvoice,
  useDeleteInvoiceById,
  IInvoice,
  AdvancedFilterOptions,
  SortField,
  SortOrder,
} from "@/features/invoices";
import { VIEWPORT_WIDTH } from "@/config";
import { getViewportSize } from "@/utils";
import { extractQueryStringValues, buildQueryString } from "./invoices.utils";
import { useViewport } from "@/hooks";
import styles from "./invoices.module.scss";

const Invoices = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { vw } = useViewport();

  const [filters, setFilters] = useState<AdvancedFilterOptions>(() =>
    extractQueryStringValues(searchParams)
  );

  const [openFilter, setOpenFilter] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [detailInvoiceId, setDetailInvoiceId] = useState<string | null>(null);
  const [detailInvoice, setDetailInvoice] = useState<IInvoice | null>(null);

  const [showBatchDeleteModal, setShowBatchDeleteModal] = useState(false);

  const { invoices, isFetching, refetch } = useGetInvoices(filters);

  const { mutate: updateInvoice, isLoading: isUpdatingInvoice } =
    useUpdateInvoice();
  const { mutate: deleteInvoiceById, isLoading: isDeletingInvoice } =
    useDeleteInvoiceById();

  useEffect(() => {
    if (vw < VIEWPORT_WIDTH.TABLET) {
      setOpenDrawer(false);
    }
  }, [vw]);

  useEffect(() => {
    const newFilters = extractQueryStringValues(searchParams);
    setFilters(newFilters);
  }, [searchParams]);

  const navigateWithFilters = useCallback(
    (newFilters: AdvancedFilterOptions) => {
      setFilters(newFilters);
      const queryString = buildQueryString(newFilters);
      setSearchParams(queryString ? `?${queryString}` : "");
    },
    [setSearchParams]
  );

  const handleBtnClick = () => {
    const { vw } = getViewportSize();

    if (vw >= VIEWPORT_WIDTH.TABLET) {
      setOpenDrawer(true);
    } else {
      navigate("/invoices/new");
    }
  };

  const handleStatusChange = (status: string, value: boolean) => {
    const updatedFilters: AdvancedFilterOptions = {
      ...filters,
      [status]: value,
    };
    navigateWithFilters(updatedFilters);
  };

  const handleSearchChange = (value: string) => {
    const updatedFilters: AdvancedFilterOptions = {
      ...filters,
      search: value || undefined,
    };
    navigateWithFilters(updatedFilters);
  };

  const handleAmountRangeChange = (min?: number, max?: number) => {
    const updatedFilters: AdvancedFilterOptions = {
      ...filters,
      amountRange:
        min !== undefined || max !== undefined
          ? { min, max }
          : undefined,
    };
    navigateWithFilters(updatedFilters);
  };

  const handleSortChange = (field: SortField, order: SortOrder) => {
    const updatedFilters: AdvancedFilterOptions = {
      ...filters,
      sort: { field, order },
    };
    navigateWithFilters(updatedFilters);
  };

  const handleResetFilters = () => {
    const resetFilters: AdvancedFilterOptions = {
      draft: false,
      pending: false,
      paid: false,
    };
    navigateWithFilters(resetFilters);
    setOpenFilter(false);
  };

  const handleToggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    const allIds = invoices.map((inv) => inv.id);
    const allSelected = allIds.every((id) => selectedIds.includes(id));

    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allIds);
    }
  };

  const handleViewInvoice = (id: string) => {
    const invoice = invoices.find((inv) => inv.id === id);
    if (invoice) {
      setDetailInvoice(invoice);
      setDetailInvoiceId(id);
    }
  };

  const handleCloseDetail = () => {
    setDetailInvoiceId(null);
    setDetailInvoice(null);
  };

  const handleEditInvoice = (invoice: IInvoice) => {
    const { vw } = getViewportSize();

    if (vw >= VIEWPORT_WIDTH.TABLET) {
      setDetailInvoiceId(null);
      setDetailInvoice(null);
      setOpenDrawer(true);
    } else {
      navigate(`/invoices/${invoice.id}/edit`);
    }
  };

  const handleDeleteInvoice = (invoice: IInvoice) => {
    deleteInvoiceById(invoice.id, {
      onSuccess: () => {
        refetch();
      },
    });
  };

  const handleMarkAsPaid = (invoice: IInvoice) => {
    const updatedInvoice = { ...invoice, status: "paid" as const };
    updateInvoice(updatedInvoice, {
      onSuccess: () => {
        setDetailInvoice(updatedInvoice);
        refetch();
      },
    });
  };

  const handleMarkAsPending = (invoice: IInvoice) => {
    const updatedInvoice = { ...invoice, status: "pending" as const };
    updateInvoice(updatedInvoice, {
      onSuccess: () => {
        setDetailInvoice(updatedInvoice);
        refetch();
      },
    });
  };

  const handleBatchMarkAsPaid = () => {
    const invoicesToUpdate = invoices.filter((inv) =>
      selectedIds.includes(inv.id)
    );

    invoicesToUpdate.forEach((invoice) => {
      const updatedInvoice = { ...invoice, status: "paid" as const };
      updateInvoice(updatedInvoice);
    });

    setSelectedIds([]);
    setTimeout(() => refetch(), 100);
  };

  const handleBatchMarkAsPending = () => {
    const invoicesToUpdate = invoices.filter((inv) =>
      selectedIds.includes(inv.id)
    );

    invoicesToUpdate.forEach((invoice) => {
      const updatedInvoice = { ...invoice, status: "pending" as const };
      updateInvoice(updatedInvoice);
    });

    setSelectedIds([]);
    setTimeout(() => refetch(), 100);
  };

  const handleBatchDelete = () => {
    selectedIds.forEach((id) => {
      deleteInvoiceById(id);
    });

    setSelectedIds([]);
    setShowBatchDeleteModal(false);
    setTimeout(() => refetch(), 100);
  };

  const showSelection = selectedIds.length > 0;
  const hasActiveFilters =
    filters.draft ||
    filters.pending ||
    filters.paid ||
    (filters.search && filters.search.trim() !== "") ||
    (filters.amountRange &&
      (filters.amountRange.min !== undefined ||
        filters.amountRange.max !== undefined));

  const filterHandlers = {
    onStatusChange: handleStatusChange,
    onSearchChange: handleSearchChange,
    onAmountRangeChange: handleAmountRangeChange,
    onSortChange: handleSortChange,
    onReset: handleResetFilters,
  };

  return (
    <main className={clsx("container", styles.main)}>
      <Drawer open={openDrawer} onOutsideClick={() => setOpenDrawer(false)}>
        <InvoiceForm
          onSave={() => {
            setOpenDrawer(false);
            refetch();
          }}
          onCancel={() => setOpenDrawer(false)}
        />
      </Drawer>

      <InvoiceDetailDrawer
        invoice={detailInvoice}
        open={detailInvoiceId !== null}
        onClose={handleCloseDetail}
        onEdit={handleEditInvoice}
        onDelete={handleDeleteInvoice}
        onMarkAsPaid={handleMarkAsPaid}
        onMarkAsPending={handleMarkAsPending}
        isLoading={isUpdatingInvoice}
      />

      <div className={styles.toolbar}>
        <div>
          <h1 className={styles.title}>发票管理</h1>
          <p className={styles.subtitle}>
            共 {invoices.length} 张发票
            {hasActiveFilters && (
              <span className={styles.filter_info}>
                （已筛选）
              </span>
            )}
          </p>
        </div>

        <div className={styles.toolbar_actions}>
          {showSelection && (
            <div className={styles.batch_actions}>
              <span className={styles.selected_count}>
                已选择 {selectedIds.length} 项
              </span>
              <Button
                variant="secondary"
                size="small"
                onClick={handleBatchMarkAsPaid}
              >
                标记为已付款
              </Button>
              <Button
                variant="secondary"
                size="small"
                onClick={handleBatchMarkAsPending}
              >
                标记为待付款
              </Button>
              <Button
                variant="danger"
                size="small"
                onClick={() => setShowBatchDeleteModal(true)}
              >
                删除
              </Button>
              <Button
                variant="secondary"
                size="small"
                onClick={() => setSelectedIds([])}
              >
                取消选择
              </Button>
            </div>
          )}

          {!showSelection && (
            <>
              <Filter
                options={filters}
                open={openFilter}
                onClick={setOpenFilter}
                handlers={filterHandlers}
              />

              <Button
                aria-label="新建发票"
                onClick={handleBtnClick}
                icon={
                  <div className={styles.circle}>
                    <Icon name="plus" />
                  </div>
                }
              >
                <span className={styles.button_text}></span>
              </Button>
            </>
          )}
        </div>
      </div>

      {!invoices.length && !isFetching && (
        <EmptyListMessage
          hasFilters={hasActiveFilters}
          onClearFilters={handleResetFilters}
        />
      )}

      {isFetching && <LoadingView text="加载中..." />}

      {!isFetching && !!invoices.length && (
        <InvoiceList
          invoices={invoices}
          selectedIds={selectedIds}
          showSelection={showSelection}
          onToggleSelection={handleToggleSelection}
          onSelectAll={handleSelectAll}
          onViewInvoice={handleViewInvoice}
        />
      )}

      {showBatchDeleteModal && (
        <div className={styles.modal_overlay}>
          <div className={styles.modal_content}>
            <h2 className={styles.modal_title}>确认删除</h2>
            <p className={styles.modal_message}>
              确定要删除选中的 {selectedIds.length} 张发票吗？此操作无法撤销。
            </p>
            <div className={styles.modal_actions}>
              <Button
                variant="secondary"
                onClick={() => setShowBatchDeleteModal(false)}
              >
                取消
              </Button>
              <Button
                variant="danger"
                loading={isDeletingInvoice}
                disabled={isDeletingInvoice}
                onClick={handleBatchDelete}
              >
                删除
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Invoices;
