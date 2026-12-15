<script setup lang="ts">
import { computed, ref } from 'vue'

export interface Bar {
  label: string
  color: string
  value: number
  min: number
  max: number
  highlight?: boolean
}

const props = defineProps<{
  title: string
  text: string
  bars: Bar[]
  format: (v: number) => string
  note?: string
}>()

const hovered = ref<number | null>(null)

// Bars share one linear scale from zero so lengths compare honestly.
const scaleMax = computed(() => Math.max(...props.bars.map(b => b.max)) * 1.04)
const pct = (v: number) => `${(v / scaleMax.value) * 100}%`
</script>

<template>
  <figure class="card p-5 sm:p-6 flex flex-col gap-4 min-w-0">
    <figcaption class="flex flex-col gap-1">
      <h3 class="font-display text-base font-semibold text-ink">{{ title }}</h3>
      <p class="text-sm text-ink-2 leading-relaxed">{{ text }}</p>
    </figcaption>

    <div class="flex flex-col gap-3" role="list">
      <div
        v-for="(bar, i) in bars"
        :key="bar.label"
        role="listitem"
        class="group relative grid grid-cols-[7.5rem_1fr] sm:grid-cols-[8.5rem_1fr] items-center gap-3 rounded-md -mx-2 px-2 py-1 transition-colors"
        :class="hovered === i ? 'bg-ink/[0.04] dark:bg-white/[0.04]' : ''"
        tabindex="0"
        :aria-label="`${bar.label}: median ${format(bar.value)}, fastest ${format(bar.min)}, slowest ${format(bar.max)}`"
        @mouseenter="hovered = i"
        @mouseleave="hovered = null"
        @focus="hovered = i"
        @blur="hovered = null"
      >
        <span class="flex items-center gap-2 text-sm text-ink-2 truncate">
          <span class="w-2.5 h-2.5 rounded-[3px] flex-none" :style="{ background: bar.color }" />
          <span :class="bar.highlight ? 'font-semibold text-ink' : ''">{{ bar.label }}</span>
        </span>
        <div class="relative flex items-center gap-3">
          <div class="relative h-6 flex-1">
            <div
              class="h-full rounded-r-[4px] transition-[width] duration-700 ease-out"
              :style="{ width: pct(bar.value), background: bar.color }"
            />
            <!-- min–max whisker -->
            <div
              class="absolute top-1/2 h-px bg-ink-3/70"
              :style="{ left: pct(bar.min), width: `calc(${pct(bar.max)} - ${pct(bar.min)})` }"
            />
          </div>
          <span
            class="w-16 text-right font-mono text-xs tabular-nums whitespace-nowrap"
            :class="bar.highlight ? 'text-ink font-semibold' : 'text-ink-2'"
          >{{ format(bar.value) }}</span>

          <div
            v-if="hovered === i"
            class="absolute z-10 bottom-full mb-2 left-0 rounded-lg bg-ink text-surface px-3 py-2 font-mono text-xs leading-relaxed shadow-lg pointer-events-none whitespace-nowrap"
          >
            <div class="font-semibold">{{ bar.label }}</div>
            <div>median {{ format(bar.value) }}</div>
            <div class="opacity-75">fastest {{ format(bar.min) }} · slowest {{ format(bar.max) }}</div>
          </div>
        </div>
      </div>
    </div>

    <p v-if="note" class="font-mono text-xs text-ink-3">{{ note }}</p>
  </figure>
</template>
