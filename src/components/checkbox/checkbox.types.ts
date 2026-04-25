export type CheckboxProps = {
  label: string;
  className?: string;
  checked?: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
};
