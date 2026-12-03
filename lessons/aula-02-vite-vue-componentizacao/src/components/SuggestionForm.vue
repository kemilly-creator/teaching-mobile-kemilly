<script setup>
import { ref } from 'vue'
import { validarSugestao } from '../validarSugestao.js'

const emit = defineEmits(['sugestao'])
const titulo = ref('')
const descricao = ref('')
const erros = ref({ titulo: '', descricao: '' })
const sucesso = ref('')

function editar(campo) {
  erros.value[campo] = ''
  sucesso.value = ''
}
function limpar() {
  titulo.value = ''
  descricao.value = ''
  erros.value = { titulo: '', descricao: '' }
  sucesso.value = ''
}
function registrar() {
  sucesso.value = ''
  const resultado = validarSugestao(titulo.value, descricao.value)
  erros.value = resultado.erros
  if (!resultado.valido) return
  emit('sugestao', resultado.dados)
  limpar()
  sucesso.value = 'Sugestão registrada nesta sessão.'
}
</script>

<template>
  <section class="suggestion-panel" aria-labelledby="suggestion-heading">
    <h2 id="suggestion-heading">Sugira uma melhoria para o Painel EDA</h2>
    <form data-testid="suggestion-form" novalidate @submit.prevent="registrar">
      <label for="suggestion-title">Título (obrigatório)</label>
      <p id="title-help">De 5 a 60 caracteres, sem contar espaços externos.</p>
      <input id="suggestion-title" data-testid="title-input" v-model="titulo" type="text" required
        :aria-invalid="Boolean(erros.titulo)" aria-describedby="title-help title-error" @input="editar('titulo')" />
      <p id="title-error" data-testid="title-error" class="error" aria-live="polite">{{ erros.titulo }}</p>

      <label for="suggestion-description">Descrição (obrigatória)</label>
      <p id="description-help">De 15 a 300 caracteres, sem contar espaços externos.</p>
      <textarea id="suggestion-description" data-testid="description-input" v-model="descricao" rows="4" required
        :aria-invalid="Boolean(erros.descricao)" aria-describedby="description-help description-error" @input="editar('descricao')"></textarea>
      <p id="description-error" data-testid="description-error" class="error" aria-live="polite">{{ erros.descricao }}</p>
      <div class="actions">
        <button data-testid="submit-suggestion" type="submit">Registrar</button>
        <button data-testid="clear-suggestion" type="button" class="secondary" @click="limpar">Limpar</button>
      </div>
      <p data-testid="suggestion-success" role="status">{{ sucesso }}</p>
    </form>
  </section>
</template>

<style scoped>
.suggestion-panel { margin-top: 24px; padding: 20px; border: 1px solid #cbd9cf; border-radius: 8px; }
h2 { color: #123d27; }
label { display: block; font-weight: 700; margin-top: 16px; }
p { margin: 6px 0; line-height: 1.5; }
input, textarea { width: 100%; font: inherit; padding: 12px; border: 1px solid #52685a; border-radius: 4px; }
textarea { resize: vertical; }
.error { color: #a61926; }
[aria-invalid="true"] { border: 2px solid #a61926; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin: 16px 0; }
button { min-height: 48px; padding: 10px 18px; border: 1px solid #005c2e; border-radius: 4px; color: white; background: #005c2e; font-weight: 700; }
.secondary { background: white; color: #005c2e; }
:focus-visible { outline: 3px solid #926000; outline-offset: 3px; }
[role="status"] { color: #166534; font-weight: 700; }
</style>
