// marwajs-dom/vue - Vue adapter
import { computed, type ComputedRef, type Ref } from "vue";
import dom, { type Dom } from "./index.js";

/**
 * Reactive Dom wrapper for a template ref.
 *
 * ```vue
 * <script setup>
 * const el = ref<HTMLElement | null>(null);
 * const $ = useDom(el);
 * </script>
 * <template><div ref="el" /></template>
 * ```
 */
export function useDom<T extends Element = HTMLElement>(
  el: Ref<T | null>,
): ComputedRef<Dom> {
  return computed(() => dom(el.value ?? undefined));
}
