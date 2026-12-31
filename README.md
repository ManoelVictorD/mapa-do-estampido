# Mapa do Estampido

Dashboard completo da proibição de fogos com estampido por estado e município: lei, multa, exceção, canal de denúncia, fonte e data.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

SP proíbe fogos com estampido pela Lei 17.389/2021, com multa de 150 UFESPs para pessoa física, R$ 5.763 em 2026; SC aprovou a Lei 19.764/2026 e TO tem a Lei 4.133/2023 (Prefeituras de Vinhedo, Joinville e Colombo; Defensoria TO, 15 a 18/12/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/mapa-do-estampido/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/mapa-do-estampido.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: Prefeituras de Vinhedo, Joinville e Colombo e Defensoria TO, 15 a 18/12/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/stuff/jjdhcgnv664p9huj0nvmxwu7l/payments.js (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
