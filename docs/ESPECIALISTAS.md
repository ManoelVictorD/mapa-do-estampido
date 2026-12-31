# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| d3/d3 | visualização sob medida de distribuição, ranking e série | painel BI em src/main.js |
| zcreativelabs/react-simple-maps (varredura 2026-12-31, A108) | mapa clicável por unidade federativa como segmentação | mapa esquemático por UF que filtra a tabela |
| spiculedata/saiku (varredura 2026-12-31, A108) | BI multidimensional com filtro cruzado e drill-down | abas, filtros, tabela ordenável e detalhe ao clicar |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.
