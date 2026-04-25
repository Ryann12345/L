import clsx from "clsx";
import { type StatusProps } from "./status.types";
import styles from "./status.module.scss";

const statusLabels: Record<"paid" | "pending" | "draft", string> = {
  paid: "已付款",
  pending: "待付款",
  draft: "草稿",
};

export const Status = (props: StatusProps) => {
  const { name, className } = props;

  return (
    <div className={clsx(styles.status, styles[name], className)}>
      <span> {statusLabels[name]}</span>
    </div>
  );
};
