# Validação técnica — 03/12/2026

Base: commit 339cfd2def0260f50c7fd721afe0c54bb5a66ac1.

- Node 22.16.0: comando `node --experimental-strip-types --test tests/dominio.test.mjs` executado em cópia local dos arquivos, conferidos por git hash-object: 2 testes aprovados, 0 falhas.
- TypeScript global 5.8.3: `tsc --strict --noEmit --target es2022 src/dominio.ts` executado sem erros. Apenas domínio, não tipagem integral Expo 57/TypeScript 6.
- Checkpoint por inspeção de tokens: 5/5. Contrastes de referência em fundo branco: 17,85; 7,58; 7,13; 6,47:1.
- Clonagem bloqueada por DNS de github.com; registry.npmjs.org sem resolução, cache npm vazio. Arquivos de domínio e teste recuperados pelo conector e reproduzidos localmente com hashes idênticos.
- Pendências: instalação Expo, typecheck integral, renderização real, capturas antes/depois, teste em aparelho, teste cego de 60 segundos com outra dupla e correção baseada em observação real.
- Nenhum GitHub Actions utilizado.
