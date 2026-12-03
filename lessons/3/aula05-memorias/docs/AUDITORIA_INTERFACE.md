# M1 — Scanner de Barreiras

**Regra:** durante os primeiros 60 segundos, não altere o código. Use o app.

| # | Barreira observada | Evidência concreta | Quem pode ser prejudicado? | Prioridade |
|---|---|---|---|---|
| 1 |  |  |  | alta / média / baixa |
| 2 |  |  |  | alta / média / baixa |
| 3 |  |  |  | alta / média / baixa |
| 4 |  |  |  | alta / média / baixa |

## Duas barreiras que vamos corrigir primeiro

1. 
2. 

## Perguntas de apoio

- O que parece acionável?
- O toque dá uma resposta perceptível?
- Algum estado importante depende só de cor?
- O conteúdo está apertado ou sem hierarquia?
- A ação teria um nome compreensível para um leitor de tela?
- O alvo de toque parece pequeno?


## Auditoria estática (03/12/2026)
1. Controle sem área mínima explícita: corrigido com 48 × 48 dp.
2. Controle sem papel, nome, estado acessível e feedback: corrigido com semântica de botão e pressed.
3. Cabeçalho sem imagem local e agrupamento flexível: corrigido com Image decorativa, Flexbox, gap e quebra.
A lógica original permanece. Observações por leitura do código, sem teste em aparelho.
