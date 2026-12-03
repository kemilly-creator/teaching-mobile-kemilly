<script setup>
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
</script>

<template>
  <div class="page-shell">
    <AppHeader />

    <main>
      <ProjectCard />
    </main>

    <footer class="app-footer">
      <small>Desenvolvimento de Sistemas Web · IFMA · 2026</small>
    </footer>
  </div>
</template>

<style scoped>
.app-footer {
  margin-top: 24px;
  color: #5f6b65;
}
</style>

