// marwajs-dom/svelte - Svelte action
import dom, { type Dom } from "./index.js";

type Cleanup = void | (() => void);

/**
 * Svelte action: runs a callback with a Dom wrapper of the node.
 *
 * ```svelte
 * <div use:domAction={(d) => d.on("click", handle)} />
 * ```
 * The callback may return a cleanup, run on update or destroy.
 */
export function domAction(node: Element, fn: (d: Dom) => Cleanup = () => {}) {
  let cleanup: Cleanup;
  const run = (f: (d: Dom) => Cleanup) => {
    if (typeof cleanup === "function") cleanup();
    cleanup = f(dom(node));
  };
  run(fn);
  return {
    update: run,
    destroy() {
      if (typeof cleanup === "function") cleanup();
    },
  };
}
