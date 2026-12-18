// marwajs-dom/react - React adapter
import { useMemo, useState } from "react";
import dom, { type Dom } from "./index.js";

/**
 * Callback ref + live Dom wrapper for the element it mounts.
 *
 * ```tsx
 * const [ref, $] = useDom<HTMLDivElement>();
 * useEffect(() => {
 *   $.find(".title").text("Hello");
 * }, [$]);
 * return <div ref={ref}><h2 className="title" /></div>;
 * ```
 */
export function useDom<T extends Element = HTMLElement>(): [
  (el: T | null) => void,
  Dom,
] {
  const [el, setEl] = useState<T | null>(null);
  const d = useMemo(() => dom(el ?? undefined), [el]);
  return [setEl, d];
}
