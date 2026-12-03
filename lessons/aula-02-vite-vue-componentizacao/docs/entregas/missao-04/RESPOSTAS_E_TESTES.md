# Missão 04 — Formulários e Validação — Painel EDA

Projeto: Painel EDA, protótipo com dados fictícios e agregados. Implementação: [8af9e9d](https://github.com/kemilly-creator/teaching-mobile-kemilly/commit/8af9e9d96eb38d378481fd3618047ff1c2e30cde).

## Respostas para a ficha individual (revisar antes de entregar)

**O que foi acrescentado e preservado?** Foi criado SuggestionForm.vue para registrar propostas de melhoria do Painel EDA. O cabeçalho, rodapé e componente de cartão foram mantidos. Como a base ainda tinha botão estático e apenas um cartão, foram implementados dois cartões de interesse independentes, sem misturar seu contador com o de sugestões.

**Como os dados chegam ao resumo?** v-model liga input e textarea aos refs. @submit.prevent chama registrar, que usa validarSugestao. Se válido, defineEmits emite uma vez o objeto {titulo, descricao}; App.vue recebe pelo evento sugestao, acrescenta à lista reativa e calcula o último registro. Os campos são limpos e o sucesso indica registro apenas na sessão.

**Por que uma entrada inválida não é registrada?** trim remove apenas espaços externos; campos vazios ou com comprimentos fora de 5–60 e 15–300 são rejeitados. Mensagens individuais são exibidas e o retorno antecipado impede emissão e incremento. A edição limpa o erro daquele campo e o sucesso anterior, sem apagar o texto do outro campo.

**Microdesafio individual:** não observado pelo professor. Sugestão para praticar: trocar o mínimo de título para 7 no validador e atualizar a orientação e mensagem, testar 6 e 7 caracteres e restaurar a regra original.

**IA:** ChatGPT auxiliou na implementação, criação dos testes e documentação. A estudante deve revisar o código e explicar as decisões. Não houve execução de GitHub Actions.

**Ambiente:** Node 22.16.0, npm 10.9.2; testes unitários em cópias locais dos dois arquivos, hashes Git idênticos aos do commit. DNS do registro npm indisponível neste ambiente. Build e teste de navegador não verificados.

## Evidências

| Caso | Entrada/esperado | Observado |
|---|---|---|
| T01 | Campos vazios: rejeitar ambos | Validador aprovado |
| T02 | Somente espaços: rejeitar | Validador aprovado |
| T03 | Título 4/5/60/61: rejeitar/aceitar/aceitar/rejeitar | Quatro testes aprovados |
| T04 | Descrição 14/15/300/301: rejeitar/aceitar/aceitar/rejeitar | Quatro testes aprovados |
| T05 | Espaços externos removidos, internos preservados | Validador aprovado |
| T06 | Erro apenas no campo inválido | Dois testes aprovados |
| T07 | Revalidar entrada corrigida | Validador aprovado; interação não verificada |
| T08 | Clique e Enter no input: um incremento cada | Não verificado no navegador |
| T09 | Enter no textarea: quebra sem envio | Quebra preservada no validador; interação não verificada |
| T10 | Limpar campos e feedback, preservar resumo | Não verificado no navegador |
| T11 | Segunda submissão vazia não incrementa | Não verificado no navegador |
| T12 | Duas sugestões, resumo da última | Não verificado no navegador |
| T13 | Dois cartões com estados independentes | Não verificado no navegador |
| T14 | Tab, rótulos, erros e foco | Seletores e atributos inspecionados; teste manual pendente |
| T15 | Recarregar reinicia sessão | Não verificado no navegador |
| T16 | Build sem erros | Não verificado |

Teste unitário: 15 aprovados, 0 falhas. Seletores exigidos presentes: 12/12. Isto não equivale ao checker oficial nem à nota.

## Como concluir

Na pasta do projeto: npm ci; npm run test:a04; npm run dev. Em outro terminal: npm run build. Instale o course/ pelo instalador oficial do professor se ainda não estiver disponível; então execute node course/runner.mjs status, node course/runner.mjs mission 04 e node course/runner.mjs check 04. Não inventar checker-04.json. Registrar resultados observados, preencher ficha oficial com identificação e data reais, exportar PDF e entregar pelo canal indicado. Exportar não significa entregar.
