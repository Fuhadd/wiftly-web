import type { CSSProperties, ReactElement } from "react";

type Kind = "dot" | "plus" | "wave";

const shapes: Record<Kind, { viewBox: string; shape: ReactElement }> = {
  dot: { viewBox: "0 0 12 12", shape: <circle cx="6" cy="6" r="6" fill="currentColor" /> },
  plus: {
    viewBox: "0 0 20 20",
    shape: <path d="M2 10h16M10 2v16" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />,
  },
  wave: {
    viewBox: "0 0 56 16",
    shape: <path d="M4 11q8-10 16 0t16 0t16 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />,
  },
};

type Props = { kind: Kind; x: string; y: string; color: string; hideOnSmall?: boolean };

/** A small decorative sprinkle, positioned inside its section. */
export default function Confetti({ kind, x, y, color, hideOnSmall }: Props) {
  const style: CSSProperties = { left: x, top: y, color };
  const className = `confetti confetti--${kind}${hideOnSmall ? " confetti--hide-sm" : ""}`;
  return (
    <svg className={className} style={style} viewBox={shapes[kind].viewBox} aria-hidden="true">
      {shapes[kind].shape}
    </svg>
  );
}
