export type ButtonProps = {
  icon?: React.ReactNode;
  variant?: "primary" | "secondary" | "tertiary" | "danger";
  size?: "small" | "medium" | "large";
  loading?: boolean;
  children?: React.ReactNode;
} & React.ComponentPropsWithoutRef<"button">;
