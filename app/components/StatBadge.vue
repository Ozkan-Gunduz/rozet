<template>
    <svg
        ref="root"
        class="stat-badge"
        :class="{ pop: isInfinity }"
        xmlns="http://www.w3.org/2000/svg"
        :width="width"
        height="35"
        :viewBox="`0 0 ${width} 35`"
        role="img"
        :aria-label="`${finalText} ${label}`"
    >
        <rect :width="numberWidth" height="35" :fill="colors[0]" />
        <rect :x="numberWidth" :width="labelWidth" height="35" :fill="colors[1]" />
        <path :d="numberPath" fill="#FFFFFF" />
        <path :d="labelPath" fill="#FFFFFF" />
    </svg>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import { layoutText } from "#shared/utils/glyphLayout";
import { STAT_GLYPHS } from "~/data/statGlyphs";

/**
 * A two-panel Rozet badge whose number counts up from 1 when it scrolls into view.
 * Text is drawn from glyph outlines, like every Rozet badge, so it needs no web font.
 */
const props = defineProps<{
    /** Target number, or Infinity for ∞ */
    value : number;
    label : string;
    colors : [string, string];
    /** Milliseconds to wait after becoming visible */
    delay ?: number;
}>();

const { locale } = useI18n();
const root = ref<SVGSVGElement | null>(null);

const FONT_SIZE = 12;
const SPACING = 2;
const PADDING = 14;
const DURATION = 1400;

const isInfinity = computed(() => !Number.isFinite(props.value));
// ∞ is a small glyph at text size
const numberSize = computed(() => (isInfinity.value ? 20 : FONT_SIZE));
const formatter = computed(() => new Intl.NumberFormat(locale.value === "en" ? "en-US" : "tr-TR"));
const format = (n : number) => (isInfinity.value ? "∞" : formatter.value.format(n));

const finalText = computed(() => format(props.value));
// server render and no-JS visitors see the real number
const shown = ref(props.value);

// both panels are sized for the final text, so the badge does not jitter while counting
const numberWidth = computed(() => (layoutText(STAT_GLYPHS.number, finalText.value, numberSize.value, SPACING)?.width ?? 20) + PADDING * 2);
const labelLayout = computed(() => layoutText(STAT_GLYPHS.label, props.label, FONT_SIZE, SPACING));
const labelWidth = computed(() => (labelLayout.value?.width ?? 40) + PADDING * 2);
const width = computed(() => numberWidth.value + labelWidth.value);

const numberPath = computed(() => layoutText(STAT_GLYPHS.number, format(shown.value), numberSize.value, SPACING)?.path(numberWidth.value / 2, 17.5) ?? "");
const labelPath = computed(() => labelLayout.value?.path(numberWidth.value + labelWidth.value / 2, 17.5) ?? "");

let frame = 0;
let timer : ReturnType<typeof setTimeout> | undefined;
let observer : IntersectionObserver | undefined;

function countUp()
{
    const target = props.value;
    const start = performance.now();
    const step = (now : number) =>
    {
        const t = Math.min((now - start) / DURATION, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        shown.value = Math.max(1, Math.round(1 + (target - 1) * eased));
        if (t < 1)
        {
            frame = requestAnimationFrame(step);
        }
    };
    frame = requestAnimationFrame(step);
}

onMounted(() =>
{
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (isInfinity.value || reduceMotion || typeof IntersectionObserver === "undefined")
    {
        return;
    }
    shown.value = 1;
    const element = root.value;
    if (!element)
    {
        shown.value = props.value;
        return;
    }
    observer = new IntersectionObserver((entries) =>
    {
        if (entries.some(entry => entry.isIntersecting))
        {
            observer?.disconnect();
            timer = setTimeout(countUp, props.delay ?? 0);
        }
    }, { threshold: 0.6 });
    observer.observe(element);
});

onBeforeUnmount(() =>
{
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    observer?.disconnect();
});
</script>

<style scoped>
.stat-badge {
    display: block;
    flex: none;
}

/* ∞ arrives once the counters have finished */
.stat-badge.pop {
    animation: stat-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) 1.6s both;
    transform-origin: center;
    transform-box: fill-box;
}

@keyframes stat-pop {
    from {
        opacity: 0;
        transform: scale(0.4);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

@media (prefers-reduced-motion: reduce) {
    .stat-badge.pop {
        animation: none;
    }
}
</style>
