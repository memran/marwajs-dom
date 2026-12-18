import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import type { Dom } from "../index.js";
import { useDom } from "../react.js";

describe("react adapter", () => {
  it("wraps the mounted element", async () => {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    let captured: Dom | undefined;

    function App() {
      const [ref, d] = useDom();
      captured = d;
      return createElement("div", { ref, id: "inner" }, "hi");
    }

    await act(async () => root.render(createElement(App)));
    expect(captured?.length).toBe(1);
    expect(captured?.first).toBe(container.firstElementChild);

    await act(async () => root.unmount());
    container.remove();
  });
});
