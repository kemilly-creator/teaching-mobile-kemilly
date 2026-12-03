<script setup>
import { ref, computed } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
import AppFooter from './components/AppFooter.vue'
import SuggestionForm from './components/SuggestionForm.vue'

const projetos = [
  { id: 1, titulo: 'Painel EDA — Frequência', descricao: 'Facilitar a leitura de indicadores fictícios de frequência e permanência escolar.' },
  { id: 2, titulo: 'Painel EDA — Acompanhamento', descricao: 'Organizar informações fictícias de acompanhamento estudantil.' }
]
const interesses = ref([])
const totalInteresses = computed(() => interesses.value.length)
const sugestoes = ref([])
const ultima = computed(() => sugestoes.value.at(-1))
function marcarInteresse(id) {
  if (!interesses.value.includes(id)) interesses.value.push(id)
}
function registrarSugestao(dados) {
  sugestoes.value.push(dados)
}
</script>

<template>
  <div class="page-shell">
    <AppHeader />
    <main>
      <p>Dados fictícios e agregados — protótipo didático.</p>
      <div class="cards">
        <ProjectCard v-for="projeto in projetos" :key="projeto.id"
          :titulo="projeto.titulo" :descricao="projeto.descricao"
          :interessado="interesses.includes(projeto.id)" @interesse="marcarInteresse(projeto.id)" />
      </div>
      <p>Interesses: <span data-testid="interest-total">{{ totalInteresses }}</span></p>
      <SuggestionForm @sugestao="registrarSugestao" />
      <section aria-label="Resumo das sugestões" aria-live="polite">
        <h2>Resumo das sugestões</h2>
        <p>Total: <span data-testid="suggestion-total">{{ sugestoes.length }}</span></p>
        <div v-if="ultima">
          <p>Último título: <span data-testid="suggestion-last-title">{{ ultima.titulo }}</span></p>
          <p>Última descrição: <span data-testid="suggestion-last-description" class="description">{{ ultima.descricao }}</span></p>
        </div>
        <p v-else>Nenhuma sugestão registrada.</p>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.cards { display: grid; gap: 16px; }
.description { white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
