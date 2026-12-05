# Diretrizes do Projeto - Diário de Classe

## Regras Obrigatórias em Toda Implementação

1. **Atualização Automática da Documentação e dos Pacotes de Distribuição**:
   - Sempre que houver implementação relevante no código, atualizar a documentação correspondente (`README.md` e, quando aplicável, o manual específico em `MANUAL_*.md`).
   - Sempre que uma implementação for concluída ou modificada no código ou na documentação, executar `npm run pack` para atualizar:
     - O arquivo ZIP completo do projeto (`public/diario-de-classe-projeto.zip`).
     - O arquivo HTML único autônomo (`public/app-unico.html` e `public/diario-de-classe.html`).
     - O manifesto de versão (`public/version.json`).

2. **Sinalização de Alterações em Regras de Segurança**:
   - Sempre que houver qualquer alteração ou adição nas regras de segurança do banco de dados (`database.rules.json` ou `firestore.rules`), sinalizar explicitamente ao usuário para que ele possa atualizar as regras no console do Firebase.

3. **Integridade Referencial e Controle de Acesso**:
   - Manter as validações de integridade referencial antes de qualquer exclusão (professores com turmas, alunos com notas/faltas, turmas com alunos/dados, escolas com turmas, disciplinas com planos).
   - Respeitar a segregação de permissões entre Administrador e Professor comum.

4. **Versionamento Semântico (`package.json` + `CHANGELOG.md`)**:
   - Sempre que houver implementação relevante ou correção, incrementar a versão em `package.json` (SemVer: `PATCH` para correções, `MINOR` para novas funcionalidades, `MAJOR` para mudanças estruturais) e registrar a entrada correspondente em `CHANGELOG.md` antes de executar `npm run pack`.

