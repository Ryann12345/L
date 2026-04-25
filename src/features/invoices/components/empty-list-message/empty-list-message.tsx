import { ReactComponent as EmptyMessage } from "@/assets/icons/illustration-empty.svg";
import { Button } from "@/components";
import styles from "./empty-list-message.module.scss";

export interface EmptyListMessageProps {
  hasFilters?: boolean;
  onClearFilters?: () => void;
}

export const EmptyListMessage = (props: EmptyListMessageProps) => {
  const { hasFilters = false, onClearFilters } = props;

  return (
    <div className={styles.empty_list_message}>
      <EmptyMessage className={styles.illustration} />

      {hasFilters ? (
        <>
          <h1 className={styles.title}>未找到匹配的发票</h1>
          <p className={styles.message}>
            没有找到符合当前筛选条件的发票。请尝试调整筛选条件或
            <Button
              variant="secondary"
              size="small"
              onClick={onClearFilters}
              className={styles.clear_btn}
            >
              清除所有筛选
            </Button>
          </p>
        </>
      ) : (
        <>
          <h1 className={styles.title}>暂无发票</h1>
          <p className={styles.message}>
            点击 <span className={styles.highlight}>新建发票</span> 按钮开始创建您的第一张发票
          </p>
        </>
      )}
    </div>
  );
};
