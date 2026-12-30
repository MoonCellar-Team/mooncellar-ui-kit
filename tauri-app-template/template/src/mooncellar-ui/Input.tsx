import type { KeyboardEventHandler } from "react";

export function Input({
  value,
  placeholder,
  readOnly = false,
  onChange,
  onKeyDown,
}: {
  value: string;
  placeholder?: string;
  readOnly?: boolean;
  onChange?: (next: string) => void;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
}) {
  return (
    <input
      type="text"
      data-mc-focusable=""
      className="mc-input"
      value={value}
      placeholder={placeholder}
      readOnly={readOnly}
      onChange={(e) => onChange?.(e.target.value)}
      onKeyDown={onKeyDown}
    />
  );
}

export function Textarea({
  value,
  placeholder,
  rows,
  readOnly = false,
  disabled = false,
  spellCheck,
  className,
  onChange,
  onKeyDown,
}: {
  value: string;
  placeholder?: string;
  rows?: number;
  readOnly?: boolean;
  disabled?: boolean;
  spellCheck?: boolean;
  className?: string;
  onChange?: (next: string) => void;
  onKeyDown?: KeyboardEventHandler<HTMLTextAreaElement>;
}) {
  const cls = className ? `mc-textarea ${className}` : "mc-textarea";
  return (
    <textarea
      data-mc-focusable=""
      className={cls}
      value={value}
      placeholder={placeholder}
      rows={rows}
      readOnly={readOnly}
      disabled={disabled}
      spellCheck={spellCheck}
      onChange={(e) => onChange?.(e.target.value)}
      onKeyDown={onKeyDown}
    />
  );
}

export function RangeSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 5,
  suffix = "%",
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  onChange: (next: number) => void;
}) {
  return (
    <label className="mc-range">
      <span className="mc-range__label">{label}</span>
      <input
        type="range"
        data-mc-focusable=""
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="mc-range__val">
        {value}
        {suffix}
      </span>
    </label>
  );
}
