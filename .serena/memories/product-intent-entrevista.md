---
name: product-intent-entrevista
description: Respostas do Ian na entrevista de Product Intent do Exams App (iniciada 2026-12-01), para não perguntar de novo
metadata:
  type: project
  modified: 2026-12-01T00:49:57.755Z
---

Ver [[ai-native-sdlc]]. Respostas até agora (palavras do Ian resumidas):

1. Problema: estudar para concursos envolve atividades desconectadas (reunir documentos oficiais, consultar questões, conferir gabaritos, acompanhar resultados, entender erros, decidir o que reestudar) espalhadas entre PDFs, sites de bancas, plataformas de questões, apps de anotação e IA. Falta ligação entre questões erradas, conhecimento que faltou, anotações, materiais e revisões futuras. Exemplos: PPSA 2025 e DATAPREV 2026. Não quer só resolver questões nem só guardar documentos: quer que cada concurso contribua para construir o conhecimento progressivamente sem perder histórico e contexto. Já houve várias tentativas anteriores de construir o produto.



2. Tentativas anteriores falharam por: crescimento prematuro de escopo, retrabalho, dificuldade de consolidar identidade visual e UX satisfatórias. Agora: incremental, escopo inicial bem definido, cada etapa validada e aprovada antes da próxima. Etapas que o Ian quer (ordem): Intent → Requirements and Design Spec → Brand Guidelines → Design System → Motion → Screens and Whole Flow (layout básico, sidebar com concursos, visualização, navegação e resolução de questões, estados loading/erro/vazio) → Clickable Prototype → Design Review. Casos reais de validação: DATAPREV 2026 e PPSA 2025. Fora da v1 (releases futuras): grafos de conhecimento, flashcards, repetição espaçada, leitura avançada de PDF, IA. Mantém a visão completa, mas base visual/estrutural/funcional primeiro.


3. Público: uso pessoal do Ian. Abrir para outros concurseiros é possibilidade futura, não prioridade. Escopo atual = só PROTOTIPAÇÃO, não produto em produção: sem autenticação, autorização, usuários, banco de dados, backend, pagamentos ou infra. Objetivo: validar identidade visual, Design System, Motion, layout, navegação e experiência de resolução de questões num protótipo interativo com DATAPREV 2026 e PPSA 2025. Arquitetura/implementação só depois do protótipo aprovado.


4. Necessidades / fluxo do 1º protótipo (mínimo): abrir app → ver concursos na sidebar → escolher DATAPREV 2026 ou PPSA 2025 → ver questões reais (enunciado, alternativas, elementos visuais) → navegar entre questões. Foco: Brand Guidelines, Design System, Motion, layout, responsividade, navegação básica. FORA: filtros, busca, resolução de questões, correção, simulados, cronômetro, relatórios, anotações. (Isso substitui a menção anterior a "resolução de questões" em Screens and Whole Flow.)


5. Critérios de aprovação do protótipo: ver e selecionar DATAPREV 2026 e PPSA 2025 na sidebar; ler e navegar pelas questões de ambos; enunciados, alternativas, imagens e tabelas fiéis à prova original; funciona bem em desktop e celular; identidade visual, Design System, layout e animações consistentes e aprovados pelo Ian; percorrer todo o fluxo no protótipo interativo.
REGRA (2026-12-01): seguir EXCLUSIVAMENTE o AI-native SDLC playbook e as orientações oficiais do Claude Design; não introduzir etapas, documentos ou metodologias fora da documentação oficial; sem novas funcionalidades. Logo: intent.md no template oficial (Problem, Proposed outcome, Affected users and systems, Constraints, Open questions) em intent/.

6. Provas de referência: DATAPREV 2026 Analista TI Desenv. de Software, FGV, Tipo 1, 70 q (A–E), 11/10/2026; PPSA 2025 Analista TI Desenv. de Sistemas cód. 303, IDCAP, 60 q (A–D), 29/06/2025. Só documentos oficiais. Decisão: redigir direto intent.md (sem Open Artifact). Fonte editável = Claude Doc "Intent" (versão v0.1.0 no texto) https://claude.ai/artifact/DtArvvmabd2fkLPXrRnDiw (Ian quer documento, não .md). Aprovado em 2026-12-01; exportado para intent/intent.md, PR 27 merged na dev em 2026-12-01 (intent aceito). Próximo: etapa Design, só com aprovação explícita do Ian.
