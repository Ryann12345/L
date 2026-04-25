import { useEffect, useRef, useState } from "react";
import { Icon, Checkbox, TextField } from "@/components";
import { type FilterProps } from "./filter.types";
import { SortField, SortOrder } from "../../types";
import styles from "./filter.module.scss";

const sortFieldOptions: { value: SortField; label: string }[] = [
  { value: "createdAt", label: "创建日期" },
  { value: "paymentDue", label: "到期日期" },
  { value: "total", label: "金额" },
  { value: "clientName", label: "客户名称" },
];

const sortOrderOptions: { value: SortOrder; label: string }[] = [
  { value: "desc", label: "降序" },
  { value: "asc", label: "升序" },
];

export const Filter = (props: FilterProps) => {
  const { open, options, handlers, onClick } = props;
  const divRef = useRef<HTMLDivElement>(null);

  const [localSearch, setLocalSearch] = useState(options.search || "");
  const [localMinAmount, setLocalMinAmount] = useState(
    options.amountRange?.min?.toString() || ""
  );
  const [localMaxAmount, setLocalMaxAmount] = useState(
    options.amountRange?.max?.toString() || ""
  );

  useEffect(() => {
    setLocalSearch(options.search || "");
  }, [options.search]);

  useEffect(() => {
    setLocalMinAmount(options.amountRange?.min?.toString() || "");
    setLocalMaxAmount(options.amountRange?.max?.toString() || "");
  }, [options.amountRange]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.code !== "Space") return;
    onClick(true);
  };

  useEffect(() => {
    const handler = (e: Event) => {
      if (!divRef.current) return;
      if (divRef.current.contains(e.target as Node)) return;
      onClick(false);
    };

    window.addEventListener("click", handler);

    return () => window.removeEventListener("click", handler);
  }, []);

  const handleSearchSubmit = () => {
    handlers.onSearchChange(localSearch);
  };

  const handleAmountRangeSubmit = () => {
    const min = localMinAmount ? parseFloat(localMinAmount) : undefined;
    const max = localMaxAmount ? parseFloat(localMaxAmount) : undefined;
    handlers.onAmountRangeChange(min, max);
  };

  const hasActiveFilters =
    options.draft ||
    options.pending ||
    options.paid ||
    (options.search && options.search.trim() !== "") ||
    (options.amountRange &&
      (options.amountRange.min !== undefined ||
        options.amountRange.max !== undefined));

  return (
    <div
      ref={divRef}
      tabIndex={0}
      className={styles.filter}
      onClick={() => onClick(true)}
      onKeyDown={handleKeyDown}
    >
      <p className={styles.text}>
        {hasActiveFilters && <span className={styles.filter_dot}></span>}
        筛选
        <span>与排序</span>
      </p>
      <Icon name="arrow-down" className={styles.arrow_icon} />

      {open && (
        <div
          className={styles.options_container}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.section}>
            <h3 className={styles.section_title}>关键词搜索</h3>
            <div className={styles.search_row}>
              <TextField
                placeholder="搜索发票号、客户、描述..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
              />
              <button
                className={styles.apply_btn}
                onClick={handleSearchSubmit}
              >
                搜索
              </button>
            </div>
          </div>

          <div className={styles.divider}></div>

          <div className={styles.section}>
            <h3 className={styles.section_title}>状态筛选</h3>
            <div className={styles.status_options}>
              <Checkbox
                label="草稿"
                checked={options.draft}
                onChange={(val) => handlers.onStatusChange("draft", val)}
              />
              <Checkbox
                label="待付款"
                checked={options.pending}
                onChange={(val) => handlers.onStatusChange("pending", val)}
              />
              <Checkbox
                label="已付款"
                checked={options.paid}
                onChange={(val) => handlers.onStatusChange("paid", val)}
              />
            </div>
          </div>

          <div className={styles.divider}></div>

          <div className={styles.section}>
            <h3 className={styles.section_title}>金额区间</h3>
            <div className={styles.amount_row}>
              <TextField
                placeholder="最小金额"
                type="number"
                value={localMinAmount}
                onChange={(e) => setLocalMinAmount(e.target.value)}
              />
              <span className={styles.amount_separator}>至</span>
              <TextField
                placeholder="最大金额"
                type="number"
                value={localMaxAmount}
                onChange={(e) => setLocalMaxAmount(e.target.value)}
              />
            </div>
            <button
              className={styles.apply_btn}
              onClick={handleAmountRangeSubmit}
            >
              应用金额筛选
            </button>
          </div>

          <div className={styles.divider}></div>

          <div className={styles.section}>
            <h3 className={styles.section_title}>排序方式</h3>
            <div className={styles.sort_row}>
              <select
                className={styles.select}
                value={options.sort?.field || "createdAt"}
                onChange={(e) =>
                  handlers.onSortChange(
                    e.target.value as SortField,
                    options.sort?.order || "desc"
                  )
                }
              >
                {sortFieldOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <select
                className={styles.select}
                value={options.sort?.order || "desc"}
                onChange={(e) =>
                  handlers.onSortChange(
                    options.sort?.field || "createdAt",
                    e.target.value as SortOrder
                  )
                }
              >
                {sortOrderOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <>
              <div className={styles.divider}></div>
              <button
                className={styles.reset_btn}
                onClick={handlers.onReset}
              >
                清除所有筛选
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
