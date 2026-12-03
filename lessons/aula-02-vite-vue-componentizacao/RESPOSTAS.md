# Respostas e registro da atividade — Vue 3

## Rota e execução
Rota A (npm) escolhida para a validação local. A edição e a reconstrução do código foram realizadas; a execução em navegador ainda não foi confirmada. O ambiente remoto possui Node.js 22.16.0 e npm 10.9.2, mas não conseguiu resolver github.com para clonar o projeto. Não há build dist/ versionado. Não foi utilizado GitHub Actions.

## 2. Fluxo principal
- `index.html`: contém `<div id="app"></div>` e carrega `src/main.js`.
- `src/main.js`: importa createApp de vue, o CSS global e App.vue; monta com `createApp(App).mount('#app')`.
- `src/App.vue`: importa e usa AppHeader, ProjectCard e AppFooter.
- `src/components/`: reúne cabeçalho, card principal e rodapé.

## 3. Comparação antes e depois
1. Foram separadas as responsabilidades de apresentar o cabeçalho, exibir o card do projeto e apresentar o rodapé. App.vue ficou responsável pela composição da página.
2. AppHeader.vue, ProjectCard.vue e AppFooter.vue podem ser lidos isoladamente, pois cada um possui seu próprio template e estilos.
3. Componentes demais atrapalham quando dividem trechos simples sem uma responsabilidade clara, aumentando a navegação entre arquivos e a complexidade da manutenção.

### Reconstrução
A reconstrução foi registrada em commits sucessivos: restauração de docs/App-monolitico.vue (2e0ccd49), reconexão de AppHeader (d8112f37), reconexão de ProjectCard (8fd761c3) e reconexão de AppFooter com os três imports. Os trechos HTML e estilos monolíticos correspondentes foram removidos progressivamente. A execução visual a cada estágio ainda requer validação local.

## 4. Anatomia do SFC
O template define a estrutura visual. O script setup de App.vue contém os imports dos componentes. O style scoped de cada filho restringe os estilos ao seu componente. Não é necessário script nos três filhos nesta aula.

Árvore:
```text
#app
└── App.vue
    ├── AppHeader.vue
    ├── main
    │   └── ProjectCard.vue
    └── AppFooter.vue
```

## 5–8. Validação e revisão
Verificações estáticas executadas sobre os arquivos e os textos preparados para o commit:
- [x] Ponto de montagem #app
- [x] Três imports no main.js
- [x] Três imports e tags em App.vue
- [x] Cada filho possui template e estilo scoped
- [x] Personalização dos três filhos
- [x] Botão estático, sem recursos da próxima aula
- [x] App.vue sem seções monolíticas
- [x] Nomes e localização dos três arquivos conferidos.
- [ ] Aplicação aberta por HTTP e renderização conferida.
- [ ] HMR observado após salvar alteração de texto no AppHeader.
- [ ] Console do navegador sem erros.
- [ ] npm ci e npm run build concluídos.
- [ ] Revisão pela dupla e histórico local após git pull.

Não confundir a validação estática com compilação ou teste no navegador. Na rota Python, editar o fonte não atualiza o dist/ sem recompilação; não foi utilizada essa rota.

Para concluir no terminal, na raiz do repositório:
```powershell
git pull --ff-only
cd lessons/aula-02-vite-vue-componentizacao
npm ci
npm run dev
```
Abra o endereço exibido, altere temporariamente uma frase em AppHeader.vue, salve e observe o HMR; restaure o texto e confira F12 > Console. Em outro terminal na pasta da aula, execute:
```powershell
npm run build
git status
git log -5 --oneline
```

## 9. Ticket de saída (quatro linhas; confirmar pessoalmente após os testes)
1. Vue 3 é o framework; Vite organiza o ambiente de desenvolvimento e a compilação.
2. AppHeader.vue é um componente porque encapsula a estrutura e o estilo do cabeçalho com responsabilidade própria.
3. Os três arquivos filhos são importados e usados como tags no template de App.vue.
4. A rota escolhida é npm, que exige Node.js e dependências instaladas; a execução local ainda está pendente.

## Revalidação estática — 03/12/2026

- [x] Montagem HTML.
- [x] Entrada Vue.
- [x] Imports e tags.
- [x] Templates e estilos scoped.
- [x] Personalização em cada componente.
- [x] Botão estático.
- [x] Manifesto e lockfile coerentes.
- [x] Plugin Vue configurado.

Resultado: 8/8 verificações estáticas aprovadas. Não equivalem a build ou execução visual.

Nova tentativa de clonar o repositório para execução local falhou por DNS (`Could not resolve host: github.com`). O ambiente dispõe de Node.js 22.16.0 e npm 10.9.2, mas não tem cache npm disponível nem resolução do registry.npmjs.org. O lockfile existe e suas versões diretas foram conferidas. Permanecem pendentes npm ci, build, HMR, console e revisão pela dupla. Nenhum resultado de execução foi presumido. Sem GitHub Actions.
