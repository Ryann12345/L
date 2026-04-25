import ReactDOM from "react-dom";
import { useEffect } from "react";
import clsx from "clsx";
import { Backdrop } from "@/components";
import { type DrawerProps } from "./drawer.types";
import styles from "./drawer.module.scss";

export const Drawer = (props: DrawerProps) => {
  const { open, children, onOutsideClick, position = "left" } = props;

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.documentElement.style.overflow = "auto";
    };
  }, [open]);

  return ReactDOM.createPortal(
    <>
      <div
        className={clsx(
          styles.drawer,
          styles[position],
          { [styles.drawer__open]: open },
          { [styles[`drawer__open_${position}`]]: open }
        )}
      >
        {children}
      </div>
      <Backdrop show={open} onClick={onOutsideClick} />
    </>,
    document.body
  );
};
