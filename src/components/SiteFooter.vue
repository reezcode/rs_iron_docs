<template>
  <footer class="border-t border-rule bg-surface-2">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between text-sm text-ink-3">
      <div class="flex items-center gap-3">
        <img src="/favicon.png" alt="" class="w-6 h-6" />
        <p>&copy; 2026 RsIron. Dependency injection for modern Dart.</p>
      </div>
      <nav class="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
        <router-link to="/docs" class="hover:text-ink transition-colors">Docs</router-link>
        <router-link to="/benchmarks" class="hover:text-ink transition-colors">Benchmarks</router-link>
        <a href="https://pub.dev/packages/rs_iron" target="_blank" rel="noopener" class="hover:text-ink transition-colors">pub.dev</a>
        <a href="https://github.com/reezcode/rs_iron" target="_blank" rel="noopener" class="hover:text-ink transition-colors">GitHub</a>
        <a href="https://github.com/reezcode" target="_blank" rel="noopener" class="hover:text-ink transition-colors">Made by Reezcode</a>
      </nav>
    </div>
  </footer>
</template>
