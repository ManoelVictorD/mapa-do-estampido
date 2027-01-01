# Operacao do mapa da proibicao de fogos com estampido

## Publicacao
Pages a partir da main, com `npm test` verde e capturas do gate visual
conferidas. O painel mistura lei estadual, regra municipal, multa, excecao e
canal de denuncia; publicar municipio novo exige fonte oficial e data da
conferencia, nunca copia de portal de noticia sem a lei.

## Saude e frescor
Uptime horario da pagina e do security.txt. A saude que importa e juridica:
SP proibe pela Lei 17.389/2021 com multa de 150 UFESPs, e SC aprovou a Lei
19.764/2026; se uma lei for alterada ou suspensa, o frescor vencido bloqueia
o texto de proibicao ate reconferir no diario oficial.

## Diagnostico
Municipio marcado errado: confira se a regra e estadual ou municipal, se a
excecao e para evento autorizado e se o tipo de fogo e com estampido ou so
de vista. Reproduza no nucleo `src/lib/nucleo.js` com UF, municipio, tipo e
quem solta, e corrija dado e teste juntos.

## Rollback
Rollback reverte o commit de dados e republica a versao anterior do mapa.
Se a lei nova caiu, a versao anterior volta com aviso de revisao, porque
morador decide denuncia e lojista decide estoque com essa pagina.

## Escalacao
Responsavel: Manoel Victor Duarte, contato pelo GitHub. Divergencia entre
lei, decreto municipal e canal de denuncia escala antes de republicar o
municipio afetado; na duvida, o painel mostra nao publicado em vez de chutar
a regra.
