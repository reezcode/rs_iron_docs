<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Check, Copy } from 'lucide-vue-next'
import { docSections } from '../config/docs'
import SiteFooter from '../components/SiteFooter.vue'

const activeSection = ref(docSections[0].id)

const categories = ['Getting Started', 'API Reference'] as const
const sectionsIn = (category: typeof categories[number]) =>
  docSections.filter(s => s.category === category)

// Scroll spy: the section whose top most recently crossed the upper third of the viewport is active.
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(
    entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) activeSection.value = visible[0].target.id
    },
    { rootMargin: '-80px 0px -60% 0px' },
  )
  docSections.forEach(s => {
    const el = document.getElementById(s.id)
    if (el) observer!.observe(el)
  })
})
onBeforeUnmount(() => observer?.disconnect())

const copiedKey = ref<string | null>(null)
async function copy(key: string, code: string) {
  try {
    await navigator.clipboard.writeText(code)
    copiedKey.value = key
    setTimeout(() => { if (copiedKey.value === key) copiedKey.value = null }, 1500)
  } catch {
    // Clipboard can be blocked; the code stays selectable.
  }
}
</script>

<template>
  <div>
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-8 md:gap-14 pt-24 md:pt-28 pb-16">
      <!-- Sidebar -->
      <aside class="md:w-56 flex-shrink-0">
        <!-- Mobile: horizontal chip row -->
        <nav class="md:hidden -mx-4 px-4 flex gap-2 overflow-x-auto pb-2" aria-label="Docs sections">
          <a
            v-for="section in docSections"
            :key="section.id"
            :href="'#' + section.id"
            class="whitespace-nowrap px-3 py-1.5 rounded-full text-sm border transition-colors"
            :class="activeSection === section.id ? 'border-rs-blue/40 bg-rs-blue/10 text-rs-blue dark:text-blue-400 dark:border-blue-400/40' : 'border-rule text-ink-2'"
          >{{ section.sidebarTitle }}</a>
        </nav>

        <nav class="hidden md:block sticky top-28" aria-label="Docs sections">
          <template v-for="category in categories" :key="category">
            <h3 class="text-xs font-semibold uppercase tracking-wider text-ink-3 mb-3 mt-8 first:mt-0">{{ category }}</h3>
            <ul class="space-y-1 border-l border-rule">
              <li v-for="section in sectionsIn(category)" :key="section.id">
                <a
                  :href="'#' + section.id"
                  class="block -ml-px pl-4 py-1.5 text-sm border-l-2 transition-colors"
                  :class="activeSection === section.id ? 'border-rs-blue dark:border-blue-400 text-rs-blue dark:text-blue-400 font-medium' : 'border-transparent text-ink-2 hover:text-ink hover:border-ink-3/50'"
                  :aria-current="activeSection === section.id ? 'location' : undefined"
                >{{ section.sidebarTitle }}</a>
              </li>
            </ul>
          </template>
          <router-link to="/benchmarks" class="mt-8 block card p-4 text-sm hover:border-rs-blue/30 transition-colors">
            <span class="font-semibold text-ink">Benchmarks</span>
            <span class="block text-ink-3 mt-1">rs_iron vs get_it and injectable</span>
          </router-link>
        </nav>
      </aside>

      <!-- Content -->
      <article class="flex-1 min-w-0 max-w-3xl">
        <section
          v-for="section in docSections"
          :key="section.id"
          :id="section.id"
          class="mb-20 scroll-mt-24"
        >
          <template v-for="(block, index) in section.blocks" :key="index">
            <h1 v-if="block.type === 'h1'" class="font-display text-4xl font-extrabold tracking-tight text-ink mb-4">{{ block.content }}</h1>
            <h2 v-else-if="block.type === 'h2'" class="font-display text-3xl font-bold tracking-tight text-ink mb-6">{{ block.content }}</h2>
            <h3 v-else-if="block.type === 'h3'" class="font-display text-xl font-semibold text-ink mt-10 mb-4">{{ block.content }}</h3>

            <p v-else-if="block.type === 'p-lead'" class="text-lg text-ink-2 mb-8 leading-relaxed" v-html="block.content"></p>
            <p v-else-if="block.type === 'p'" class="text-ink-2 mb-6 leading-relaxed" v-html="block.content"></p>

            <ul v-else-if="block.type === 'list'" class="list-disc pl-5 space-y-3 text-ink-2 mb-6 leading-relaxed marker:text-ink-3">
              <li v-for="(item, i) in block.items" :key="i" v-html="item"></li>
            </ul>

            <dl v-else-if="block.type === 'api-list'" class="grid gap-3 mb-8">
              <div v-for="(item, i) in block.items" :key="i" class="card p-5">
                <dt class="font-mono text-sm font-semibold text-rs-blue dark:text-blue-400 mb-1.5" v-html="item.name"></dt>
                <dd class="text-ink-2 text-sm leading-relaxed" v-html="item.description"></dd>
              </div>
            </dl>

            <div v-else-if="block.type === 'code'" class="group relative mb-8 rounded-2xl bg-[var(--code-bg)] border border-white/5 shadow-lg overflow-hidden">
              <div class="flex items-center justify-between px-4 h-10 border-b border-white/5">
                <div v-if="block.isWindow" class="flex gap-2">
                  <span class="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                  <span class="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                  <span class="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                </div>
                <span v-else class="font-mono text-xs text-slate-500">{{ block.language === 'bash' ? 'terminal' : block.language }}</span>
                <button
                  class="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  :aria-label="`Copy ${block.language} code`"
                  @click="copy(section.id + index, block.content)"
                >
                  <Check v-if="copiedKey === section.id + index" class="w-3.5 h-3.5 text-emerald-400" />
                  <Copy v-else class="w-3.5 h-3.5" />
                  {{ copiedKey === section.id + index ? 'Copied' : 'Copy' }}
                </button>
              </div>
              <div class="p-5 font-mono text-sm overflow-x-auto">
                <highlightjs :language="block.language" :code="block.content" class="!bg-transparent !p-0 !m-0" />
              </div>
            </div>
          </template>
        </section>
      </article>
    </div>
    <SiteFooter />
  </div>
</template>
