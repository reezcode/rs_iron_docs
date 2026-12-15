<script setup lang="ts">
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div class="min-h-screen font-sans text-ink bg-page selection:bg-rs-blue selection:text-white transition-colors duration-300">
    <a href="#content" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-3 focus:py-2 focus:rounded-lg focus:bg-surface focus:text-ink">Skip to content</a>
    <Navbar />
    <main id="content">
      <router-view />
    </main>
  </div>
</template>
