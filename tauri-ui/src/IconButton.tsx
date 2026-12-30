import type { ReactNode } from "react";
import type { ButtonKind } from "./Button";
import { Icon, type IconName } from "./Icon";

export type IconButtonSize = "sm" | "md";

export function IconButton({
  icon,
  children,
  label,
  kind = "default",
  size = "md",
  active = false,
  disabled,
  ariaExpanded,
  className,
  onClick,
}: {
  icon?: IconName;
  children?: ReactNode;
  label: string;
  kind?: ButtonKind;
  size?: IconButtonSize;
  active?: boolean;
  disabled?: boolean;
  ariaExpanded?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const cls = [
    "mc-btn",
    kind !== "default" ? `mc-btn--${kind}` : "",
    "mc-icon-btn",
    size !== "md" ? `mc-icon-btn--${size}` : "",
    active ? "mc-icon-btn--active" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      data-mc-focusable=""
      className={cls}
      title={label}
      aria-label={label}
      aria-expanded={ariaExpanded}
      disabled={disabled}
      onClick={onClick}
    >
      {icon ? <Icon name={icon} size={16} /> : children}
    </button>
  );
}
