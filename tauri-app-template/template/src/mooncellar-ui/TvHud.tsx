import { GamepadGlyph, type GamepadButtonGlyph } from "./GamepadGlyph";

export interface TvHudPrompt {
  key: GamepadButtonGlyph;
  label: string;
}

export function TvHud({
  prompts,
  deviceLabel,
  connected = false,
  className = "",
}: {
  prompts: TvHudPrompt[];
  deviceLabel?: string | null;
  connected?: boolean;
  className?: string;
}) {
  return (
    <footer className={`mc-tv-hud ${className}`.trim()}>
      <div className="mc-tv-hud__prompts">
        {prompts.map((item, idx) => (
          <span key={`${item.key}-${idx}`} className="mc-tv-hud__item">
            <GamepadGlyph button={item.key} />
            <span>{item.label}</span>
          </span>
        ))}
      </div>
      {deviceLabel && (
        <div className="mc-tv-hud__device">
          <span
            className={`mc-tv-hud__dot${connected ? " mc-tv-hud__dot--connected" : ""}`}
            aria-hidden="true"
          />
          <span>{deviceLabel}</span>
        </div>
      )}
    </footer>
  );
}
