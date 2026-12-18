// @vitest-environment node
import { describe, expect, it } from "vitest";

describe("SSR", () => {
  it("imports every entry point without a DOM", async () => {
    expect(typeof document).toBe("undefined");
    expect(typeof window).toBe("undefined");

    const core = await import("../index.js");
    await import("../store.js");
    await import("../net.js");
    await import("../fx.js");
    await import("../react.js");
    await import("../vue.js");
    await import("../svelte.js");

    expect(typeof core.dom).toBe("function");
    expect(typeof core.make).toBe("function");
  });
});
