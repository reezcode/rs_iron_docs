import results from '../data/benchmarks.json'

export type LibraryId = 'rs_iron' | 'injectable' | 'get_it'
export type RuntimeId = keyof typeof results.runtime.rs_iron
export type BuildId = keyof typeof results.build.rs_iron

export interface Library {
  id: LibraryId
  label: string
  // Tailwind-free CSS variable so light/dark steps come from style.css
  color: string
}

export const libraries: Library[] = [
  { id: 'rs_iron', label: 'rs_iron', color: 'var(--series-1)' },
  { id: 'injectable', label: 'injectable', color: 'var(--series-2)' },
  { id: 'get_it', label: 'get_it (by hand)', color: 'var(--series-3)' },
]

export const runtimeScenarios: { id: RuntimeId; title: string; text: string }[] = [
  { id: 'lookup_singleton', title: 'Cached singleton lookup', text: 'Resolve a singleton that already exists.' },
  { id: 'resolve_factory_chain', title: 'Factory chain', text: 'Resolve F9: build 10 factory instances and look up 10 cached singletons.' },
  { id: 'cold_lazy_graph', title: 'Cold lazy graph', text: 'First lookup of L99 in a fresh container, creating a chain of 100 lazy singletons.' },
  { id: 'scope_cycle', title: 'Scope round trip', text: 'Open a child scope with 10 singletons, resolve one, close it.' },
  { id: 'startup', title: 'Startup', text: 'Register all 210 beans and make the container ready, which creates the 100 eager singletons.' },
]

export const buildScenarios: { id: BuildId; title: string; text: string }[] = [
  { id: 'clean', title: 'Clean build', text: 'No previous build state; every library is analyzed.' },
  { id: 'incremental', title: 'One file edited', text: 'Rebuild after changing one of the 21 graph files.' },
  { id: 'noop', title: 'No-op build', text: 'Rebuild with nothing changed.' },
]

export const benchmarkMeta = results.meta
export const runtime = results.runtime
export const build = results.build
export const generatedCode = results.generatedCode

/** How many times faster rs_iron is than hand-written get_it for a runtime scenario. */
export const runtimeSpeedup = (id: RuntimeId) =>
  results.runtime.get_it[id].median_ns / results.runtime.rs_iron[id].median_ns

export const buildSpeedup = (id: BuildId) =>
  results.build.injectable[id].median_ms / results.build.rs_iron[id].median_ms

export const formatNs = (ns: number) =>
  ns >= 1e6 ? `${(ns / 1e6).toFixed(2)} ms`
    : ns >= 1e3 ? `${(ns / 1e3).toFixed(ns >= 1e5 ? 0 : 1)} µs`
      : `${ns.toFixed(ns >= 100 ? 0 : 1)} ns`

export const formatMs = (ms: number) =>
  ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`

export const formatRatio = (r: number) => `${r >= 10 ? r.toFixed(0) : r < 1.1 ? r.toFixed(2) : r.toFixed(1)}×`
