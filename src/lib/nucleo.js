
export const FONTE_CASO = {"fonte": "Prefeituras de Vinhedo, Joinville e Colombo e Defensoria TO, 15 a 18/12/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "SP proíbe fogos com estampido pela Lei 17.389/2021, com multa de 150 UFESPs para pessoa física, R$ 5.763 em 2026; SC aprovou a Lei 19.764/2026 e TO tem a Lei 4.133/2023 (Prefeituras de Vinhedo, Joinville e Colombo; Defensoria TO, 15 a 18/12/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Mapa do Estampido","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export const DASHBOARD={titulo:"Onde o estampido é proibido",unidade:"registros com fonte",
 kpis:[{rotulo:"Estados com lei no recorte",valor:"3",contexto:"SP, SC e TO com lei citada na fonte",variacao:"recorte declarado, não é o Brasil inteiro"},
 {rotulo:"Municípios citados",valor:"3",contexto:"Vinhedo, Joinville e Colombo reforçaram a proibição",variacao:"dezembro/2026"},
 {rotulo:"Maior multa publicada",valor:"R$ 5.763",contexto:"150 UFESPs para pessoa física em SP, valor de 2026",variacao:"única multa em reais na fonte"},
 {rotulo:"Multas não publicadas",valor:"5 de 6 registros",contexto:"lei sem multa na fonte fica não publicado",variacao:"nunca zero inventado"}],
 linhas:[
 {uf:"SP",local:"Estado de São Paulo",lei:"Lei 17.389/2021",ano:2021,multa:5763,multaTexto:"150 UFESPs, R$ 5.763 em 2026 para pessoa física",canal:"canal oficial do município",fonte:"Prefeitura de Vinhedo, dez/2026"},
 {uf:"SC",local:"Estado de Santa Catarina",lei:"Lei 19.764/2026",ano:2026,multa:null,multaTexto:"não publicado na fonte consultada",canal:"canal oficial do município",fonte:"Prefeitura de Joinville, dez/2026"},
 {uf:"TO",local:"Estado do Tocantins",lei:"Lei 4.133/2023",ano:2023,multa:null,multaTexto:"não publicado na fonte consultada",canal:"Defensoria e canal oficial",fonte:"Defensoria TO, 15 a 18/12/2026"},
 {uf:"SP",local:"Vinhedo",lei:"proibição reforçada pela prefeitura",ano:2026,multa:null,multaTexto:"não publicado na fonte consultada",canal:"prefeitura de Vinhedo",fonte:"Prefeitura de Vinhedo, dez/2026"},
 {uf:"SC",local:"Joinville",lei:"proibição reforçada pela prefeitura",ano:2026,multa:null,multaTexto:"não publicado na fonte consultada",canal:"prefeitura de Joinville",fonte:"Prefeitura de Joinville, dez/2026"},
 {uf:"PR",local:"Colombo",lei:"proibição reforçada pela prefeitura",ano:2026,multa:null,multaTexto:"não publicado na fonte consultada",canal:"prefeitura de Colombo",fonte:"Prefeitura de Colombo, dez/2026"}],
 serie:[{rotulo:"2021 Lei SP",valor:1},{rotulo:"2023 Lei TO",valor:2},{rotulo:"2026 Lei SC e reforços municipais",valor:6}],
 distribuicao:[{rotulo:"SP",valor:2},{rotulo:"SC",valor:2},{rotulo:"TO",valor:1},{rotulo:"PR",valor:1}],
 ranking:[{rotulo:"SP pessoa física",valor:5763}],
 metodologia:"Recorte: somente leis e reforços citados nas fontes de dezembro/2026 da análise de mercado. Estado sem registro aqui significa sem registro na fonte consultada, nunca permitido. Multa ausente na fonte é não publicado. Fogos de vista sem estampido são a exceção usual citada nas proibições, confira o texto local.",
 qualidade:"Frescor até 21/01/2027. Cobertura parcial declarada: 6 registros, 4 estados."};
export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 const uf=texto(e.uf);const registro=DASHBOARD.linhas.find((l)=>l.uf===uf);
 itens.push({nome:"Estado",tipo:uf},{nome:"Município",tipo:texto(e.municipio)||"não informado"},{nome:"Registro no mapa",tipo:registro?registro.lei:"sem registro na fonte consultada"},{nome:"Multa publicada",tipo:registro?registro.multaTexto:"não publicado"});
 if(texto(e.tipoFogo)==="com estampido"&&registro)achados.push(achado("E01","alta","Estampido proibido no recorte","Há lei ou reforço municipal de proibição para "+uf+" na fonte. Soltar com estampido expõe a multa e a denúncia.",registro.lei));
 if(texto(e.tipoFogo)==="nao sei")achados.push(achado("E02","media","Tipo de fogo desconhecido","Sem saber se há estampido não há como saber se a festa é legal. Confira a embalagem e a nota.",uf));
 if(!registro)achados.push(achado("E03","media","Sem registro na fonte consultada","Ausência aqui não é permissão. Consulte a lei estadual e o código de posturas do município.",uf));
 if(texto(e.tipoFogo)==="de vista sem estampido")achados.push(achado("E04","baixa","Fogo de vista é a exceção usual","A exceção costuma cobrir fogo de vista sem estampido, com regras de local e horário. Confira o texto local.",uf));
 if(texto(e.tipoFogo)==="com estampido"&&texto(e.quem)==="pessoa fisica"&&registro&&registro.multa)achados.push(achado("E06","alta","Multa publicada para pessoa física","Em "+uf+" a multa publicada é "+registro.multaTexto+".",registro.multaTexto));
 if(texto(e.tipoFogo)==="com estampido"&&DASHBOARD.linhas.some((l)=>l.local.toLowerCase()===texto(e.municipio).toLowerCase()))achados.push(achado("E07","media","Município reforçou a proibição","A prefeitura de "+texto(e.municipio)+" reforçou a proibição em dezembro/2026.",texto(e.municipio)));
 if(texto(e.quem)==="empresa de eventos")achados.push(achado("E05","baixa","Empresa responde diferente","Multa e licença de empresa de eventos seguem regra própria, fora do valor de pessoa física publicado.",uf));
 return resultado(achados,itens,["Troque o estampido por fogo de vista, luz e som controlado.","Confira lei estadual, código municipal e canal de denúncia antes de comprar.","Avise vizinhos com pet, idoso e pessoa com TEA sobre horário e duração.","Guarde nota e embalagem para provar o tipo de fogo usado."]);}


export const EXEMPLOS={"risco": {"uf": "SP", "municipio": "Vinhedo", "tipoFogo": "com estampido", "quem": "pessoa fisica"}, "seguro": {"uf": "SP", "municipio": "Vinhedo", "tipoFogo": "de vista sem estampido", "quem": "empresa de eventos"}};
