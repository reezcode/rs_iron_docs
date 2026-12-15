<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, BarChart3, Check, Copy, Layers, ShieldCheck, Zap, Boxes, SlidersHorizontal, Workflow, Recycle } from 'lucide-vue-next'
import SiteFooter from '../components/SiteFooter.vue'
import { benchmarkMeta, buildSpeedup, formatRatio, runtimeSpeedup } from '../config/benchmarks'

const installCmd = 'flutter pub add rs_iron'
const copied = ref(false)
async function copyInstall() {
  try {
    await navigator.clipboard.writeText(installCmd)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    // Clipboard can be blocked (insecure origin, permissions); the command stays selectable.
  }
}

const stats = [
  { value: formatRatio(runtimeSpeedup('lookup_singleton')), label: 'faster singleton lookup' },
  { value: formatRatio(runtimeSpeedup('resolve_factory_chain')), label: 'faster factory resolution' },
  { value: formatRatio(buildSpeedup('clean')), label: 'faster clean build' },
]

const features = [
  { icon: Boxes, title: 'Annotation driven', text: 'Mark classes with <code>@Service</code>, <code>@Repository</code> or <code>@Component</code>. Constructor dependencies are wired at build time.' },
  { icon: ShieldCheck, title: 'Checked at build time', text: 'Missing dependencies, constructor cycles and duplicate names fail the build, not the app.' },
  { icon: SlidersHorizontal, title: 'Profiles & conditions', text: 'Switch beans per environment with <code>@Profile</code>, property and bean conditions, and typed <code>@Value</code> config.' },
  { icon: Layers, title: 'Child scopes', text: 'A tree of child containers. <code>IronScope.child</code> ties one to a widget subtree and disposes it with the widget.' },
  { icon: Workflow, title: 'Async beans', text: 'Async <code>@Bean</code> factories are awaited in dependency order, with no manual <code>dependsOn</code>.' },
  { icon: Recycle, title: 'Lifecycle hooks', text: '<code>@PostConstruct</code>, <code>@PreDestroy</code> and <code>Disposable</code>, disposed in reverse creation order.' },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative w-full overflow-hidden">
      <div class="absolute inset-0 z-0 bg-grid-pattern animate-pan-grid pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      <div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[48rem] h-[32rem] rounded-full bg-rs-blue/10 dark:bg-blue-500/10 blur-3xl pointer-events-none" />

      <header class="relative z-10 pt-36 sm:pt-44 pb-20 px-4 sm:px-6 max-w-4xl mx-auto text-center" v-motion-fade-visible-once>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rs-blue/20 dark:border-blue-400/20 bg-rs-blue/5 dark:bg-blue-500/10 text-rs-blue dark:text-blue-400 text-xs font-semibold mb-8">
          <span>v0.0.1</span>
          <span class="w-1 h-1 rounded-full bg-current" />
          <span>Spring-like DI for Dart</span>
        </div>
        <h1 class="font-display text-[2.75rem] leading-[1.05] sm:text-6xl md:text-7xl font-extrabold tracking-tight text-ink mb-6">
          Dependency Injection, <br class="hidden sm:block" />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-rs-blue to-rs-iron dark:from-blue-400 dark:to-slate-400">Reinforced.</span>
        </h1>
        <p class="text-lg sm:text-xl text-ink-2 mb-10 max-w-2xl mx-auto leading-relaxed">
          Code-generation first DI framework for Dart and Flutter.
          Zero mirrors, compile-time safety, and decoupled from the widget tree.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <router-link to="/docs" class="w-full sm:w-auto justify-center bg-rs-blue text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-rs-blue/25 hover:bg-rs-blue/90 hover:-translate-y-0.5 transition-all flex items-center gap-2">
            Get Started <ArrowRight class="w-4 h-4" />
          </router-link>
          <button
            class="group w-full sm:w-auto justify-center flex items-center gap-3 px-5 py-3 rounded-xl bg-surface font-mono text-sm text-ink-2 border border-rule hover:border-ink-3/40 transition-colors"
            :aria-label="`Copy install command: ${installCmd}`"
            @click="copyInstall"
          >
            <span class="text-ink-3 select-none">$</span>{{ installCmd }}
            <Check v-if="copied" class="w-4 h-4 text-emerald-500" />
            <Copy v-else class="w-4 h-4 text-ink-3 group-hover:text-ink transition-colors" />
          </button>
        </div>

        <router-link to="/benchmarks" class="mt-14 grid grid-cols-3 max-w-xl mx-auto rounded-2xl border border-rule bg-surface/70 backdrop-blur divide-x divide-rule hover:border-rs-blue/30 transition-colors">
          <div v-for="s in stats" :key="s.label" class="px-3 py-4 flex flex-col gap-1">
            <span class="font-display text-2xl sm:text-3xl font-extrabold tabular-nums text-ink">{{ s.value }}</span>
            <span class="text-xs text-ink-3 leading-snug">{{ s.label }}</span>
          </div>
        </router-link>
        <p class="mt-3 text-xs text-ink-3">vs get_it / injectable, median of {{ benchmarkMeta.graph.classes }}-class graph</p>
      </header>
    </section>

    <!-- Features -->
    <section id="features" class="py-24 px-4 sm:px-6 border-t border-rule">
      <div class="max-w-6xl mx-auto">
        <div class="max-w-2xl mb-14" v-motion-slide-visible-once-bottom>
          <span class="eyebrow">Features</span>
          <h2 class="section-title mt-3 mb-4">Everything wired before your app starts.</h2>
          <p class="text-ink-2 leading-relaxed">Annotate your classes, run <code>build_runner</code>, and get a validated container with no reflection and no hand-written registration.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="(f, i) in features" :key="f.title" class="card p-6 hover:-translate-y-0.5 hover:shadow-md transition-all" v-motion-slide-visible-once-bottom :delay="i * 50">
            <span class="icon-chip mb-5"><component :is="f.icon" class="w-5 h-5" /></span>
            <h3 class="font-display font-semibold text-ink mb-2">{{ f.title }}</h3>
            <p class="text-sm text-ink-2 leading-relaxed" v-html="f.text" />
          </div>
        </div>
      </div>
    </section>

    <!-- Comparisons -->
    <section id="comparisons" class="py-24 px-4 sm:px-6 bg-surface-2 border-y border-rule">
      <div class="max-w-6xl mx-auto">
        <div class="max-w-2xl mb-14" v-motion-slide-visible-once-bottom>
          <span class="eyebrow">Comparisons</span>
          <h2 class="section-title mt-3 mb-4">Why RsIron?</h2>
          <p class="text-ink-2">How it compares to existing Dart ecosystem standards.</p>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div class="card p-8" v-motion-slide-visible-once-bottom :delay="100">
            <span class="icon-chip mb-6"><Zap class="w-5 h-5" /></span>
            <h3 class="font-display text-xl font-bold mb-3 text-ink">vs get_it</h3>
            <p class="text-ink-2 mb-6 leading-relaxed">
              <strong class="text-ink">get_it</strong> is great, but requires manual registration boilerplate (unless paired with <code>injectable</code>).
              <strong class="text-ink">rs_iron</strong> provides Spring-Boot like annotations natively.
            </p>
            <div class="code-block">
              <span class="text-[#79c0ff]">@Service()</span><br/>
              <span class="text-[#ff7b72]">class</span> <span class="text-[#d2a8ff]">UserService</span> {<br/>
              &nbsp;&nbsp;<span class="text-[#ff7b72]">final</span> <span class="text-[#d2a8ff]">UserRepository</span> repo;<br/>
              &nbsp;&nbsp;UserService(<span class="text-[#ff7b72]">this</span>.repo); <span class="text-slate-500">// Auto-resolved!</span><br/>
              }
            </div>
          </div>

          <div class="card p-8" v-motion-slide-visible-once-bottom :delay="200">
            <span class="icon-chip mb-6"><ShieldCheck class="w-5 h-5" /></span>
            <h3 class="font-display text-xl font-bold mb-3 text-ink">vs Provider</h3>
            <p class="text-ink-2 leading-relaxed">
              <strong class="text-ink">Provider</strong> couples your dependency injection to the UI widget tree.
              <strong class="text-ink">rs_iron</strong> completely decouples DI from the UI. Access dependencies in pure Dart, Isolates, or background handlers without needing a <code>BuildContext</code>.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Benchmarks teaser -->
    <section class="py-24 px-4 sm:px-6">
      <div class="max-w-6xl mx-auto card p-8 sm:p-12 grid lg:grid-cols-[1fr_auto] gap-10 items-center relative overflow-hidden">
        <div class="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-rs-blue/10 dark:bg-blue-500/10 blur-3xl pointer-events-none" />
        <div class="relative">
          <span class="icon-chip mb-6"><BarChart3 class="w-5 h-5" /></span>
          <h2 class="section-title mb-4">Measured, not claimed.</h2>
          <p class="text-ink-2 leading-relaxed max-w-xl">
            Runtime and build benchmarks against get_it and injectable on the same {{ benchmarkMeta.graph.classes }}-class graph,
            compiled AOT and run on an {{ benchmarkMeta.cpu }}. Every number, plus the method and the script to reproduce it.
          </p>
        </div>
        <router-link to="/benchmarks" class="relative justify-self-start lg:justify-self-end inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ink text-page font-semibold hover:opacity-90 transition-opacity">
          See the benchmarks <ArrowRight class="w-4 h-4" />
        </router-link>
      </div>
    </section>

    <!-- rs_iron + BLoC -->
    <section id="bloc" class="py-24 px-4 sm:px-6 border-t border-rule overflow-x-clip">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div v-motion-slide-visible-once-left>
            <span class="eyebrow">RsIron + BLoC</span>
            <h2 class="section-title mt-3 mb-6">The Perfect Match for BLoC</h2>
            <div class="space-y-5 text-ink-2 leading-relaxed">
              <p>
                <strong class="text-ink">The Problem:</strong> When using <code>flutter_bloc</code>, developers often rely on <code>RepositoryProvider</code> and <code>BlocProvider</code> nested deep in the UI. This forces your data layer to be tightly coupled to the widget tree and reliant on <code>BuildContext</code>. Resolving them is an O(N) lookup.
              </p>
              <p>
                <strong class="text-ink">The Solution:</strong> With <strong class="text-rs-blue dark:text-blue-400">rs_iron</strong>, dependencies are accessible everywhere. You no longer need <code>BlocProvider</code> to inject dependencies down the widget tree because you can call them directly and globally without depending on context.
              </p>
              <p>
                Your Blocs and Repositories remain pure Dart classes, testable and completely independent from Flutter's UI tree.
              </p>
            </div>
          </div>

          <div class="bg-[var(--code-bg)] rounded-2xl p-6 text-sm font-mono shadow-2xl overflow-x-auto border border-white/5 min-w-0" v-motion-slide-visible-once-right>
            <div class="flex gap-2 mb-4">
              <div class="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div class="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div class="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <pre class="text-gray-300"><code><span class="text-gray-500">// 1. Services and Blocs injected automatically</span>
<span class="text-[#79c0ff]">@Controller()</span>
<span class="text-[#ff7b72]">class</span> <span class="text-[#d2a8ff]">UserBloc</span> <span class="text-[#ff7b72]">extends</span> <span class="text-[#d2a8ff]">Bloc</span> {
  <span class="text-[#ff7b72]">final</span> <span class="text-[#d2a8ff]">UserRepository</span> repo; <span class="text-gray-500">// Handled by rs_iron</span>

  UserBloc(<span class="text-[#ff7b72]">this</span>.repo) : <span class="text-[#ff7b72]">super</span>(InitialState());
}

<span class="text-gray-500">// 2. Access your Bloc anywhere, effortlessly</span>
<span class="text-[#ff7b72]">class</span> <span class="text-[#d2a8ff]">UserView</span> <span class="text-[#ff7b72]">extends</span> <span class="text-[#d2a8ff]">StatelessWidget</span> <span class="text-[#ff7b72]">with</span> <span class="text-[#79c0ff]">IronCore</span>, <span class="text-[#79c0ff]">IronMixin</span> {
  <span class="text-[#79c0ff]">@override</span>
  <span class="text-[#d2a8ff]">Widget</span> build(<span class="text-[#d2a8ff]">BuildContext</span> context) {
    <span class="text-gray-500">// No BuildContext or BlocProvider lookups needed!</span>
    <span class="text-gray-500">// Access `userBloc` directly as a property via IronMixin</span>

    <span class="text-[#ff7b72]">return</span> <span class="text-[#79c0ff]">BlocBuilder</span>&lt;<span class="text-[#d2a8ff]">UserBloc</span>, <span class="text-[#d2a8ff]">UserState</span>&gt;(
      bloc: userBloc,
      builder: (context, state) =&gt; <span class="text-[#79c0ff]">Text</span>(state.name),
    );
  }
}</code></pre>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>
