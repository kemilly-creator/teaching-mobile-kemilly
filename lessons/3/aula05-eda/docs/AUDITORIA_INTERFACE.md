# M1 — Scanner de Barreiras

**Regra:** durante os primeiros 60 segundos, não altere o código. Use o app.

| # | Barreira observada | Evidência concreta | Quem pode ser prejudicado? | Prioridade |
|---|---|---|---|---|
| 1 | Área de toque sem mínimo explícito | Estilo original do filtro de indicadores sem minHeight/minWidth | Pessoas com dificuldades motoras | alta |
| 2 | Controle sem identificação acessível explícita | Pressable original sem accessibilityRole, accessibilityLabel e accessibilityState | Usuários de leitores de tela | alta |
| 3 | Sem feedback visual explícito de pressão | Estilo original sem callback pressed | Usuários que precisam de confirmação perceptível | alta |
| 4 | Cabeçalho sem agrupamento flexível | Ausência de Image local e grupo com flexWrap/gap | Usuários de telas estreitas | média |

## Duas barreiras que vamos corrigir primeiro

1. Área mínima de toque.
2. Identificação acessível dos controles.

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
