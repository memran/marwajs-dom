import { describe, expect, it } from "vitest";
import type { Dom } from "../index.js";
import { domAction } from "../svelte.js";

describe("svelte adapter", () => {
  it("wraps the node and runs cleanups on update and destroy", () => {
    const node = document.createElement("div");
    const seen: Dom[] = [];
    const cleaned: string[] = [];

    const action = domAction(node, (d) => {
      seen.push(d);
      return () => cleaned.push("first");
    });
    expect(seen[0].first).toBe(node);

    action.update((d) => {
      d.class("updated");
      seen.push(d);
      return () => cleaned.push("second");
    });
    expect(node.className).toBe("updated");

    action.destroy();
    expect(cleaned).toEqual(["first", "second"]);
    expect(seen).toHaveLength(2);
  });
});
