import type { ReactNode } from "react";

export function ChipList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const cls = className ? `mc-chip-list ${className}` : "mc-chip-list";
  return <div className={cls}>{children}</div>;
}

export function Chip({
  children,
  active = false,
  detected = false,
  mono = false,
  dot = false,
  check = false,
  title,
  disabled,
  className,
  onClick,
}: {
  children: ReactNode;
  active?: boolean;
  detected?: boolean;
  mono?: boolean;
  dot?: boolean;
  check?: boolean;
  title?: string;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const cls = [
    "mc-chip",
    active ? "mc-chip--active" : "",
    detected && !active ? "mc-chip--detected" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      data-mc-focusable=""
      className={cls}
      title={title}
      disabled={disabled}
      onClick={onClick}
    >
      {check && active && (
        <span className="mc-chip__check" aria-hidden="true">
          ✓
        </span>
      )}
      {dot && !active && <span className="mc-chip__dot" aria-hidden="true" />}
      <span className={mono ? "mc-chip__label mc-chip__mono" : "mc-chip__label"}>
        {children}
      </span>
    </button>
  );
}
