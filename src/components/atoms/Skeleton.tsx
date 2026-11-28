import type { CSSProperties } from "react";
import { cx } from "../../lib/cx";
import "./Skeleton.css";

type SkeletonProps = {
  /** Match the element it stands in for: text lines, controls or avatars. */
  shape?: "text" | "control" | "circle";
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  className?: string;
};

/** Atom. Placeholder that mirrors the real layout. Decorative: the parent region carries aria-busy. */
export function Skeleton({ shape = "text", width = "100%", height, className }: SkeletonProps) {
  return <span className={cx("skeleton", `skeleton--${shape}`, className)} style={{ width, height }} aria-hidden="true" />;
}
