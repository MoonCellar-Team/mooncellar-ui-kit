export type GamepadButtonGlyph =
  | "A"
  | "B"
  | "X"
  | "Y"
  | "LB"
  | "RB"
  | "LT"
  | "RT"
  | "MENU"
  | "VIEW"
  | "R3";

const FACE_CLASS: Record<"A" | "B" | "X" | "Y", string> = {
  A: "mc-gp-glyph--a",
  B: "mc-gp-glyph--b",
  X: "mc-gp-glyph--x",
  Y: "mc-gp-glyph--y",
};

export function GamepadGlyph({
  button,
  className = "",
}: {
  button: GamepadButtonGlyph;
  className?: string;
}) {
  if (button === "A" || button === "B" || button === "X" || button === "Y") {
    return (
      <span className={`mc-gp-glyph mc-gp-glyph--face ${FACE_CLASS[button]} ${className}`.trim()}>
        {button}
      </span>
    );
  }
  if (button === "LB" || button === "RB") {
    return (
      <span className={`mc-gp-glyph mc-gp-glyph--shoulder ${className}`.trim()}>{button}</span>
    );
  }
  if (button === "LT" || button === "RT") {
    return (
      <span className={`mc-gp-glyph mc-gp-glyph--trigger ${className}`.trim()}>{button}</span>
    );
  }
  const label = button === "MENU" ? "☰" : button;
  return <span className={`mc-gp-glyph mc-gp-glyph--sys ${className}`.trim()}>{label}</span>;
}
