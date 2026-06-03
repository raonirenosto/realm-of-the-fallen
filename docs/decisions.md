# Realm of the Fallen — Decisões do Projeto

Este arquivo registra todas as decisões técnicas e de design tomadas durante o desenvolvimento.
Serve como "memória" entre sessões de desenvolvimento.

---

## Decisões Técnicas

| Data | Decisão | Motivo |
|------|---------|--------|
| 2025-01-XX | Plataforma: Web (HTML/CSS/JS) | Publicação fácil no Itch.io, sem dependências |
| 2025-01-XX | Sem framework/engine externo (JS puro) | Controle total, projeto leve |
| 2025-01-XX | Responsivo (mobile/tablet/desktop) | Acessibilidade em todos dispositivos |
| 2025-01-XX | i18n com JSON por locale | Facilita tradução, começando com PT-BR e EN |
| 2025-01-XX | Dados separados do código (JSON) | Manutenção fácil, traduzível, escalável |

---

## Decisões de Design

| Data | Decisão | Motivo |
|------|---------|--------|
| — | Sistema de escolhas ramificadas | Narrativa interativa com consequências |
| — | Progressão linear entre ilhas | Simplifica balanceamento e narrativa |

---

## Pendências / A Decidir

- [x] Definir tecnologia final → JS puro, sem engine
- [ ] Sistema de save/load (localStorage)
- [ ] Sistema de inventário e equipamentos
- [ ] Sistema de combate por turno
- [ ] Navegação no mapa entre locais
- [ ] Arte/visual: imagens ocasionais nas cenas
- [ ] Música/som?

---

## Histórico de Sessões

### Sessão 1
- Revisão inicial do projeto
- Criada estrutura de contexto (.amazonq/rules, docs/decisions.md)
- Projeto está em fase de pré-produção (apenas documentação)

### Sessão 2
- Decidido: JS puro, responsivo, i18n (PT-BR + EN), dados em JSON
- Implementada estrutura completa do projeto (src/)
- Implementado Capítulo 1 completo (cenas 1 a 8) com todas as ramificações
- Módulos criados: engine, dialogue, i18n, main
- Tema visual: medieval escuro (cores dourado + azul noturno)
