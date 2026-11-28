import type { GlyphKind } from "../lib/content";

export function ServiceGlyph({ kind, className = "" }: { kind: GlyphKind; className?: string }) {
  return (
    <div className={`service-glyph glyph-${kind} ${className}`.trim()} aria-hidden="true">
      <span className="glyph-cell glyph-cell-1" />
      <span className="glyph-cell glyph-cell-2" />
      <span className="glyph-cell glyph-cell-3" />
      <span className="glyph-cell glyph-cell-4" />
      <span className="glyph-cell glyph-cell-5" />
      <span className="glyph-cell glyph-cell-6" />
    </div>
  );
}
