<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useDark, useToggle } from '@vueuse/core'
import { Sun, Moon, Menu, X, Github } from 'lucide-vue-next'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
})
const toggleDark = useToggle(isDark)

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })

const links = [
  { label: 'Features', to: { path: '/', hash: '#features' } },
  { label: 'Comparisons', to: { path: '/', hash: '#comparisons' } },
  { label: 'BLoC', to: { path: '/', hash: '#bloc' } },
  { label: 'Benchmarks', to: '/benchmarks' },
  { label: 'Docs', to: '/docs' },
]
</script>

<template>
  <nav class="fixed top-0 inset-x-0 z-50 bg-page/75 backdrop-blur-xl border-b border-rule transition-colors duration-300" aria-label="Main">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
      <router-link to="/" class="flex items-center gap-2.5 font-display font-bold text-lg text-ink hover:opacity-80 transition-opacity">
        <img src="/favicon.png" alt="" class="w-7 h-7" />
        RsIron
      </router-link>

      <div class="hidden md:flex items-center gap-1 text-sm font-medium">
        <router-link
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="px-3 py-2 rounded-lg text-ink-2 hover:text-ink hover:bg-ink/5 transition-colors"
          :exact-active-class="typeof link.to === 'string' ? '!text-rs-blue dark:!text-blue-400' : ''"
        >{{ link.label }}</router-link>
      </div>

      <div class="flex items-center gap-1">
        <a
          href="https://github.com/reezcode/rs_iron"
          target="_blank"
          rel="noopener"
          class="p-2 rounded-lg text-ink-2 hover:text-ink hover:bg-ink/5 transition-colors"
          aria-label="RsIron on GitHub"
        >
          <Github class="w-5 h-5" />
        </a>
        <button
          class="p-2 rounded-lg text-ink-2 hover:text-ink hover:bg-ink/5 transition-colors"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleDark()"
        >
          <Moon v-if="!isDark" class="w-5 h-5" />
          <Sun v-else class="w-5 h-5 text-yellow-400" />
        </button>
        <button
          class="md:hidden p-2 rounded-lg text-ink-2 hover:text-ink hover:bg-ink/5 transition-colors"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          @click="open = !open"
        >
          <X v-if="open" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <div v-show="open" id="mobile-nav" class="md:hidden border-t border-rule bg-page px-4 py-3 flex flex-col">
      <router-link
        v-for="link in links"
        :key="link.label"
        :to="link.to"
        class="px-3 py-3 rounded-lg text-ink-2 hover:text-ink hover:bg-ink/5 font-medium"
        :exact-active-class="typeof link.to === 'string' ? '!text-rs-blue dark:!text-blue-400' : ''"
      >{{ link.label }}</router-link>
    </div>
  </nav>
</template>
