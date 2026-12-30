import type { ReactNode } from "react";

export function Spinner({
  size,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const cls = className ? `mc-spinner ${className}` : "mc-spinner";
  return (
    <span
      className={cls}
      style={size ? { width: size, height: size } : undefined}
      aria-hidden="true"
    />
  );
}

export function LoadingState({
  label,
  className,
}: {
  label: ReactNode;
  className?: string;
}) {
  const cls = className ? `mc-loading-state ${className}` : "mc-loading-state";
  return (
    <div className={cls} role="status" aria-live="polite">
      <Spinner />
      <span>{label}</span>
    </div>
  );
}
