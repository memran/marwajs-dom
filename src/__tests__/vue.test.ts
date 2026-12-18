import { ref } from "vue";
import { describe, expect, it } from "vitest";
import { useDom } from "../vue.js";

describe("vue adapter", () => {
  it("tracks a template ref", () => {
    const el = ref<Element | null>(null);
    const $ = useDom(el);
    expect($.value.length).toBe(0);

    const div = document.createElement("div");
    el.value = div;
    expect($.value.first).toBe(div);
  });
});
