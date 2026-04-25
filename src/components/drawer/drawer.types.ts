export type DrawerProps = {
  open?: boolean;
  children?: React.ReactNode;
  onOutsideClick?: () => void;
  position?: "left" | "right";
};
