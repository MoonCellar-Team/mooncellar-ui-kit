import { Button } from "./Button";

export function CodeBox({
  value,
  placeholder = "—",
  onCopy,
  copyLabel = "Copy",
}: {
  value: string;
  placeholder?: string;
  onCopy?: (text: string) => void;
  copyLabel?: string;
}) {
  const hasValue = Boolean(value.trim());
  return (
    <div className="mc-code-wrap">
      <div className="mc-code-box">{hasValue ? value : placeholder}</div>
      {onCopy && (
        <Button onClick={() => onCopy(value)} disabled={!hasValue}>
          {copyLabel}
        </Button>
      )}
    </div>
  );
}
