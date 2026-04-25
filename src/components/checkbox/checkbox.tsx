import { useEffect, useRef } from "react";
import clsx from "clsx";
import { type CheckboxProps } from "./checkbox.types";
import styles from "./checkbox.module.scss";

export const Checkbox = (props: CheckboxProps) => {
  const {
    label,
    checked = false,
    indeterminate = false,
    className,
    onChange,
  } = props;

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLLabelElement>) => {
    if (e.code !== "Space") return;

    onChange(!checked);
  };

  return (
    <label
      tabIndex={0}
      className={clsx(styles.checkbox_wrapper, className)}
      role="checkbox"
      aria-checked={indeterminate ? "mixed" : checked}
      onKeyDown={handleKeyDown}
    >
      <input
        ref={inputRef}
        type="checkbox"
        className={styles.checkbox}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className={styles.custom_checkbox}></span>
      <span>{label}</span>
    </label>
  );
};
