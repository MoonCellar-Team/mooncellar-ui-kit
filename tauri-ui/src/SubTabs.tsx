export function SubTabs({
  items,
  current,
  onChange,
  ariaLabel,
  className,
}: {
  items: string[];
  current: number;
  onChange: (index: number) => void;
  ariaLabel?: string;
  className?: string;
}) {
  const cls = className ? `mc-subtabs ${className}` : "mc-subtabs";
  return (
    <div className={cls} role="tablist" aria-label={ariaLabel}>
      {items.map((label, idx) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={idx === current}
          data-mc-focusable=""
          className={`mc-subtabs__item${idx === current ? " mc-subtabs__item--active" : ""}`}
          onClick={() => onChange(idx)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
