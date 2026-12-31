import type { ReactNode } from "react";
import { GamepadGlyph } from "./GamepadGlyph";

export interface TvPaneItem {
  id: string;
  label: string;
  badge?: string | number;
  tone?: "accent" | "attention" | "positive";
}

export function TvTwoPane({
  title,
  subtitle,
  items,
  activeId,
  onSelect,
  headerActions,
  railFooter,
  showTriggerHints = true,
  className = "",
  children,
}: {
  title: string;
  subtitle?: string;
  items: TvPaneItem[];
  activeId: string;
  onSelect: (id: string) => void;
  headerActions?: ReactNode;
  railFooter?: ReactNode;
  showTriggerHints?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mc-tv-twopane ${className}`.trim()}>
      <aside className="mc-tv-pane-rail" aria-label={title}>
        <div className="mc-tv-pane-rail__head">
          <div className="mc-tv-pane-rail__title">{title}</div>
          {subtitle && <div className="mc-tv-pane-rail__sub">{subtitle}</div>}
        </div>

        {showTriggerHints && (
          <div className="mc-tv-pane-rail__hint">
            <GamepadGlyph button="LT" />
            <span className="mc-tv-pane-rail__hint-line" />
            <GamepadGlyph button="RT" />
          </div>
        )}

        <div className="mc-tv-pane-tabs" role="tablist" aria-orientation="vertical">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`mc-tv-pane-tab${active ? " is-active" : ""}`}
                data-mc-focusable=""
                onClick={() => onSelect(item.id)}
              >
                <span className="mc-tv-pane-tab__label">{item.label}</span>
                {item.badge !== undefined && item.badge !== "" && item.badge !== 0 && (
                  <span
                    className={`mc-tv-pane-badge${
                      item.tone ? ` mc-tv-pane-badge--${item.tone}` : ""
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {railFooter && <div className="mc-tv-pane-rail__footer">{railFooter}</div>}
      </aside>

      <section className="mc-tv-pane-body">
        {headerActions && <div className="mc-tv-pane-body__bar">{headerActions}</div>}
        <div className="mc-tv-pane-body__content">{children}</div>
      </section>
    </div>
  );
}
