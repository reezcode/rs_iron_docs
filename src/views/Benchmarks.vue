<script setup lang="ts">
import { computed } from 'vue'
import { Gauge, Hammer, FileCode2, Terminal } from 'lucide-vue-next'
import BarChart, { type Bar } from '../components/BarChart.vue'
import SiteFooter from '../components/SiteFooter.vue'
import {
  libraries,
  runtimeScenarios,
  buildScenarios,
  benchmarkMeta as meta,
  runtime,
  build,
  generatedCode,
  runtimeSpeedup,
  buildSpeedup,
  formatNs,
  formatMs,
  formatRatio,
} from '../config/benchmarks'

const runDate = new Date(meta.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

const headline = computed(() => [
  ...runtimeScenarios.map(s => ({ ratio: runtimeSpeedup(s.id), what: s.title })),
])

const runtimeCharts = computed(() =>
  runtimeScenarios.map(s => ({
    ...s,
    bars: libraries.map<Bar>(lib => {
      const r = runtime[lib.id][s.id]
      return { label: lib.label, color: lib.color, value: r.median_ns, min: r.min_ns, max: r.max_ns, highlight: lib.id === 'rs_iron' }
    }),
  })),
)

const buildLibs = libraries.filter(l => l.id !== 'get_it') as (typeof libraries[number] & { id: 'rs_iron' | 'injectable' })[]

const buildCharts = computed(() =>
  buildScenarios.map(s => ({
    ...s,
    bars: buildLibs.map<Bar>(lib => {
      const r = build[lib.id][s.id]
      return { label: lib.label, color: lib.color, value: r.median_ms, min: r.min_ms, max: r.max_ms, highlight: lib.id === 'rs_iron' }
    }),
  })),
)

const tableRows = computed(() => [
  ...runtimeScenarios.flatMap(s =>
    libraries.map(lib => ({
      scenario: s.title, lib: lib.label, color: lib.color,
      median: formatNs(runtime[lib.id][s.id].median_ns),
      min: formatNs(runtime[lib.id][s.id].min_ns),
      max: formatNs(runtime[lib.id][s.id].max_ns),
    })),
  ),
  ...buildScenarios.flatMap(s =>
    buildLibs.map(lib => ({
      scenario: s.title, lib: lib.label, color: lib.color,
      median: formatMs(build[lib.id][s.id].median_ms),
      min: formatMs(build[lib.id][s.id].min_ms),
      max: formatMs(build[lib.id][s.id].max_ms),
    })),
  ),
])

const versions = Object.entries(meta.versions)
</script>

<template>
  <div>
    <header class="relative overflow-hidden border-b border-rule">
      <div class="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)] pointer-events-none" />
      <div class="relative max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-16 flex flex-col gap-6">
        <span class="eyebrow">Benchmarks · {{ runDate }}</span>
        <h1 class="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink max-w-3xl text-balance">
          Faster lookups, faster builds.
        </h1>
        <p class="text-lg text-ink-2 max-w-2xl leading-relaxed">
          rs_iron, injectable and hand-written get_it, measured on the same generated graph of
          {{ meta.graph.classes }} classes in {{ meta.graph.files }} files:
          {{ meta.graph.eagerSingletons }} eager singletons, {{ meta.graph.lazySingletons }} lazy singletons and
          {{ meta.graph.factories }} factories.
        </p>
        <dl class="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-3">
          <div class="flex gap-1.5"><dt>CPU</dt><dd class="text-ink-2">{{ meta.cpu }}</dd></div>
          <div class="flex gap-1.5"><dt>Dart</dt><dd class="text-ink-2">{{ meta.dart }}</dd></div>
          <div class="flex gap-1.5"><dt>OS</dt><dd class="text-ink-2">{{ meta.os }}</dd></div>
        </dl>
      </div>
    </header>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-16 flex flex-col gap-24">
      <!-- Headline ratios -->
      <section class="flex flex-col gap-6" aria-labelledby="summary">
        <div class="flex flex-col gap-2">
          <h2 id="summary" class="section-title">Compared with get_it</h2>
          <p class="text-ink-2 max-w-2xl">
            Median time per operation, rs_iron against hand-written get_it registrations. injectable generates
            get_it registrations, so its runtime numbers track get_it's closely.
          </p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div v-for="(h, i) in headline" :key="h.what" class="card p-4 sm:p-5 flex flex-col gap-1" :class="i === 0 ? 'col-span-2 md:col-span-1 ring-1 ring-rs-blue/30 dark:ring-blue-400/30' : ''">
            <span class="font-display text-3xl font-extrabold tabular-nums text-ink">
              {{ formatRatio(h.ratio) }}
              <small class="text-sm font-medium text-ink-2">faster</small>
            </span>
            <span class="text-sm text-ink-2">{{ h.what }}</span>
          </div>
        </div>
      </section>

      <!-- Runtime -->
      <section class="flex flex-col gap-6" aria-labelledby="runtime">
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-3">
            <span class="icon-chip"><Gauge class="w-5 h-5" /></span>
            <h2 id="runtime" class="section-title">Runtime</h2>
          </div>
          <p class="text-ink-2 max-w-2xl">
            Each scenario runs in a native (AOT) executable: warmed up, then measured in 15 samples of about 100 ms each.
            Bars show the median, the thin line spans the fastest to slowest sample. Shorter is faster.
          </p>
        </div>
        <div class="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-2">
          <span v-for="lib in libraries" :key="lib.id" class="inline-flex items-center gap-2">
            <span class="w-3 h-3 rounded-[3px]" :style="{ background: lib.color }" />{{ lib.label }}
          </span>
        </div>
        <div class="grid lg:grid-cols-2 gap-4">
          <BarChart
            v-for="(c, i) in runtimeCharts" :key="c.id" :title="c.title" :text="c.text" :bars="c.bars" :format="formatNs"
            :class="i === runtimeCharts.length - 1 && runtimeCharts.length % 2 ? 'lg:col-span-2' : ''"
          />
        </div>
      </section>

      <!-- Build -->
      <section class="flex flex-col gap-6" aria-labelledby="build">
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-3">
            <span class="icon-chip"><Hammer class="w-5 h-5" /></span>
            <h2 id="build" class="section-title">Build time</h2>
          </div>
          <p class="text-ink-2 max-w-2xl">
            <code>dart run build_runner build</code> with the build script already compiled, so the times cover analysis
            and code generation. get_it has no build step. Each bar is the median of {{ meta.buildRuns }} runs.
          </p>
        </div>
        <div class="grid lg:grid-cols-3 gap-4">
          <BarChart
            v-for="c in buildCharts" :key="c.id" :title="c.title" :text="c.text" :bars="c.bars" :format="formatMs"
            :note="`${formatRatio(buildSpeedup(c.id))} vs injectable`"
          />
        </div>
      </section>

      <!-- Generated code -->
      <section class="flex flex-col gap-6" aria-labelledby="generated">
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-3">
            <span class="icon-chip"><FileCode2 class="w-5 h-5" /></span>
            <h2 id="generated" class="section-title">Generated code</h2>
          </div>
          <p class="text-ink-2 max-w-2xl">
            Size of the generated registration file for the same {{ meta.graph.classes }}-class graph.
            rs_iron's output is larger than injectable's; neither uses reflection at runtime.
          </p>
        </div>
        <div class="table-card max-w-xl">
          <table>
            <thead><tr><th>Library</th><th class="num">Lines</th><th class="num">Bytes</th></tr></thead>
            <tbody>
              <tr v-for="lib in buildLibs" :key="lib.id">
                <td><span class="inline-flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-[3px]" :style="{ background: lib.color }" />{{ lib.label }}</span></td>
                <td class="num">{{ generatedCode[lib.id].lines.toLocaleString('en-US') }}</td>
                <td class="num">{{ (generatedCode[lib.id].bytes / 1024).toFixed(1) }} KB</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- All numbers -->
      <section class="flex flex-col gap-6" aria-labelledby="all">
        <div class="flex flex-col gap-2">
          <h2 id="all" class="section-title">All measurements</h2>
          <p class="text-ink-2 max-w-2xl">The numbers behind every chart. Runtime is per operation; build times are wall-clock.</p>
        </div>
        <div class="table-card">
          <table>
            <thead><tr><th>Scenario</th><th>Library</th><th class="num">Median</th><th class="num">Fastest</th><th class="num">Slowest</th></tr></thead>
            <tbody>
              <tr v-for="row in tableRows" :key="row.scenario + row.lib">
                <td class="whitespace-nowrap">{{ row.scenario }}</td>
                <td class="whitespace-nowrap"><span class="inline-flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-[3px]" :style="{ background: row.color }" />{{ row.lib }}</span></td>
                <td class="num">{{ row.median }}</td>
                <td class="num">{{ row.min }}</td>
                <td class="num">{{ row.max }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Method -->
      <section class="flex flex-col gap-8" aria-labelledby="method">
        <h2 id="method" class="section-title">How it was measured</h2>
        <div class="grid md:grid-cols-3 gap-8 text-ink-2 leading-relaxed">
          <div class="flex flex-col gap-3">
            <h3 class="font-display font-semibold text-ink">The graph</h3>
            <p>The same {{ meta.graph.classes }} classes are generated for every library, spread over {{ meta.graph.files }} files:</p>
            <ul class="list-disc pl-5 flex flex-col gap-1 text-sm">
              <li><code>S0…S99</code>: eager singletons, each depending on the previous one</li>
              <li><code>L0…L99</code>: lazy singletons, chained the same way</li>
              <li><code>F0…F9</code>: factories; <code>Fi</code> depends on <code>F(i-1)</code> and <code>L(i×10)</code></li>
            </ul>
            <p class="text-sm">get_it uses hand-written registrations of the same graph, in dependency order.</p>
          </div>
          <div class="flex flex-col gap-3">
            <h3 class="font-display font-semibold text-ink">Reading the numbers</h3>
            <ul class="list-disc pl-5 flex flex-col gap-2 text-sm">
              <li>One machine, one run of the suite. Compare libraries within a chart; absolute numbers depend on the hardware.</li>
              <li>Startup includes rs_iron's extra work: duplicate checks, profile and condition evaluation.</li>
              <li>Scope round trip uses hand-registered beans, so injectable and get_it run the same code there.</li>
              <li>Build times include build_runner's own overhead, which is the same for both generators.</li>
            </ul>
          </div>
          <div class="flex flex-col gap-3">
            <h3 class="font-display font-semibold text-ink">Versions</h3>
            <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-sm">
              <template v-for="[name, v] in versions" :key="name">
                <dt class="text-ink-3">{{ name }}</dt><dd class="text-ink">{{ v }}</dd>
              </template>
            </dl>
          </div>
        </div>
        <div class="flex flex-col gap-3">
          <h3 class="font-display font-semibold text-ink flex items-center gap-2"><Terminal class="w-4 h-4" /> Run it yourself</h3>
          <p class="text-ink-2 text-sm">From the rs_iron repository root:</p>
          <pre class="code-block"><code>dart benchmarks/tool/run_benchmarks.dart</code></pre>
        </div>
      </section>
    </div>

    <SiteFooter />
  </div>
</template>
