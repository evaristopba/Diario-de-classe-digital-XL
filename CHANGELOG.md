# 📋 Histórico de Versões (Changelog)

Todas as alterações relevantes do **Diário de Classe Digital** são registradas neste arquivo seguindo o padrão de Versionamento Semântico (`MAJOR.MINOR.PATCH`).

- **`0.x.y`**: Versões iniciais de desenvolvimento e consolidação em produção antes da `v1.0.0`.
- **`PATCH` (`0.0.x`)**: Correções pontuais, ajustes visuais e melhorias internas.
- **`MINOR` (`0.x.0`)**: Novas funcionalidades, relatórios ou regras pedagógicas.
- **`MAJOR` (`x.0.0`)**: Mudanças estruturais amplas ou alteração de formato no banco de dados.

---

## [0.0.1] - 2026-12-05

### Adicionado
- **Versionamento centralizado (`v0.0.1`)**:
  - Versão definida no `package.json` e injetada em tempo de build nos pacotes web, Vercel e HTML único (`app-unico.html` / `diario-de-classe.html`).
  - Exibição discreta da versão e data de build na tela de login e no rodapé do aplicativo, com aviso automático caso haja versão mais nova publicada em `version.json`.
  - Carimbo de emissão (`Diário de Classe Digital • v0.0.1 • Emitido em DD/MM/AAAA às HH:MM`) no rodapé de todos os relatórios PDF e planilhas Excel (`.xlsx`).
  - Criação deste `CHANGELOG.md` e atualização do fluxo em `AGENTS.md`.
- **Faixa única externa de opções nos Relatórios**:
  - Opções compartilhadas no topo da aba **Desempenho & Notas** (**Comuns: Bimestre e Anual** e **Apenas Boletim Anual**) e da aba **Frequência**.
- **Arredondamento opcional da Média Anual**:
  - Checkbox **Arredondar Média Anual (≥ 0,5)** para fechar a média anual em número inteiro (`< 0,5` desce; `≥ 0,5` sobe), preservando as notas bimestrais em decimal (`0,0`).

### Corrigido
- **Regra de `TR. EXP.` nos Boletins (PDF e Excel)**:
  - Bimestres anteriores à data de saída sem nota lançada passaram a exibir `-` (em vez de `TR. EXP.`), mantendo notas cursadas antes da saída e exibindo `TR. EXP.` apenas a partir do bimestre de saída e nas colunas finais (**Média Anual** e **Situação**, inclusive no Excel).
- **Resolução oficial dos nomes de Disciplinas**:
  - Relatórios e exportações Excel consultam `diario-classe/disciplinas` no Firebase para exibir nomes oficiais acentuados e capitalizados.
