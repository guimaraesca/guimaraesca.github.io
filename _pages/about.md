---
layout: about
title: sobre
permalink: /
alt: /en/
seo_title: Carlos Artur Guimarães — Inovação, governança e transformação digital para a educação pública
subtitle: <strong>Inovação, Governança e Transformação Digital</strong>

profile:
  align: right
  image: prof_pic.png
  image_circular: false

selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

{% include accent-dark.liquid %}

<style>
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
.post article h2.sec{scroll-margin-top:80px}
.post article a:focus-visible,.post article summary:focus-visible{outline:2px solid #DC2A17;outline-offset:2px;border-radius:4px}
.kicker{font-size:1.28rem;font-weight:700;line-height:1.32;margin:.1rem 0 .7rem;letter-spacing:-.01em}
.kicker em{font-style:normal;color:var(--red,#DC2A17)}
.lead{font-size:.96rem;line-height:1.65;margin:0 0 .65rem}
/* cinco frentes */
.fr{list-style:none;counter-reset:f;display:grid;gap:5px;margin:.2rem 0 .9rem;padding:0}
.fr li{counter-increment:f;position:relative;font-size:.84rem;line-height:1.5;padding:6px 10px 6px 34px;border-left:3px solid var(--c);background:rgba(127,127,127,.06);border-radius:0 8px 8px 0}
.fr li::before{content:counter(f);position:absolute;left:11px;top:6px;font-family:var(--mono,ui-monospace,monospace);font-weight:700;font-size:.9rem;color:var(--c)}
.fr b{font-weight:700}
/* botões */
.btns{display:flex;flex-wrap:wrap;gap:8px;margin:1rem 0 .35rem;clear:both}
.btns a{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:.82rem;padding:7px 14px;border-radius:999px;border:1.5px solid #1b1b4d;color:inherit;text-decoration:none!important;transition:background .15s ease}
.btns a:hover{background:rgba(27,27,77,.07)}
html[data-theme="dark"] .btns a{border-color:#8c9bff}
.btns i{font-size:.9rem}
.avail{font-size:.86rem;margin:0 0 .4rem}
.post article h2.sec{font-size:1.1rem;font-weight:700;margin:1.5rem 0 .6rem;padding-top:.9rem;border-top:1px solid rgba(127,127,127,.18);clear:both}
.sum{font-size:.94rem;line-height:1.65;margin:0 0 .6rem;max-width:62rem}
/* instituições agrupadas */
.ogrid{display:grid;grid-template-columns:repeat(12,1fr);gap:10px}
.og{grid-column:span var(--span);border:1px solid rgba(127,127,127,.22);border-radius:11px;padding:8px 9px 9px}
.og p{font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;letter-spacing:.08em;text-transform:uppercase;opacity:.75;margin:0 0 6px}
.og .tiles{display:flex;gap:7px}
.og .tl{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:78px;background:#fff;border:1px solid rgba(127,127,127,.2);border-radius:9px;padding:6px 8px}
.og .tl.w{flex-grow:2}
.og img{height:calc(72px / var(--sq,1));width:auto;max-width:100%;max-height:100%;min-height:0;object-fit:contain}
.og .tl.t img{max-height:calc(100% - 15px)}
.og .tl .tg{font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;font-weight:700;letter-spacing:.06em;color:#1b1b4d;line-height:1}
.ct-wrap{margin:1rem 0 .6rem;border:1px solid rgba(127,127,127,.22);border-radius:10px;padding:0 14px}
.ct-wrap summary{cursor:pointer;font-weight:600;font-size:.9rem;padding:10px 0;list-style:none}
.ct-wrap summary::-webkit-details-marker{display:none}
.ct-wrap summary::after{content:" +";color:var(--red,#DC2A17);font-family:var(--mono,ui-monospace,monospace)}
.ct-wrap[open] summary::after{content:" −"}
.foot{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.9rem;margin:1rem 0 0}
@media(max-width:991px){.og{grid-column:span 12}.og .tiles{flex-wrap:wrap}.og .tl{flex:1 0 84px}.og .tl.w{flex:2 0 172px}}
@media(max-width:520px){.og .tiles{gap:5px}.og .tl{flex:1 0 70px;height:60px;padding:4px 5px}.og .tl.w{flex:2 0 145px}.og img{height:calc(56px / var(--sq,1))}}
@media(prefers-reduced-motion:reduce){.btns a{transition:none}}
.fr a{color:inherit;text-decoration:underline;text-decoration-color:rgba(127,127,127,.55);text-underline-offset:2px}
/* competências: grade 3x3 por eixo */
.ct{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:2px 0 14px}
.ct .ax{margin:0;font-family:var(--mono,ui-monospace,monospace);font-size:.66rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;padding:0 0 4px;border-bottom:2px solid var(--c)}
.cx{display:flex;flex-direction:column;gap:3px;border:1px solid rgba(127,127,127,.22);border-top:3px solid var(--c);border-radius:8px;padding:9px 11px 10px}
.cx b{font-size:.84rem;line-height:1.3}
.cx em{font-style:normal;font-size:.77rem;line-height:1.4;opacity:.88}
.cx span{font-size:.74rem;line-height:1.5;opacity:.8}
@media(max-width:991px){.ct{grid-template-columns:1fr}.ct>*{order:var(--o)}.ct .ax{margin-top:6px}}
/* eixo em cada frente */
.fr .tag{display:inline-block;font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:0 6px;margin-right:6px;border:1px solid var(--c);border-radius:999px;line-height:1.55;vertical-align:1px}
/* etapas do método */
.st{margin:.2rem 0 .8rem;padding-left:1.3rem;font-size:.92rem;line-height:1.6;max-width:62rem}
.st li{margin-bottom:.25rem}
/* fechamento */
.close{font-size:.96rem;line-height:1.65;margin:1.4rem 0 .2rem;padding-top:.9rem;border-top:1px solid rgba(127,127,127,.18);clear:both}
/* pagina curta: cada bloco mostra o essencial e abre o resto */
.lead{margin-bottom:.8rem}
.dd{border-top:1px solid rgba(127,127,127,.28);margin:0 0 .9rem;padding:0;list-style:none;clear:both}
.dd details{border-bottom:1px solid rgba(127,127,127,.28)}
.dd summary{cursor:pointer;list-style:none;display:grid;grid-template-columns:minmax(0,1fr) 20px;gap:2px 12px;padding:9px 0;font-size:.95rem;line-height:1.4}
.dd summary::-webkit-details-marker{display:none}
.dd summary::after{content:"+";grid-column:2;grid-row:1;justify-self:end;color:var(--red,#DC2A17);font-size:1.25rem;line-height:1.1}
.dd details[open] summary::after{content:"\2013"}
.dd summary b{font-weight:700;border-left:4px solid var(--c,#1b1b4d);padding-left:10px}
html[data-theme="dark"] .dd summary b{border-left-color:var(--cd,var(--c,#8c9bff))}
.dd summary span{grid-column:1;padding-left:14px;font-size:.88rem;opacity:.85}
.dd .tx{padding:0 0 12px 14px;font-size:.92rem;line-height:1.6;max-width:62rem}
.dd .tx p{margin:0 0 .6rem}.dd .tx p:last-child{margin:0}.dd .st{margin:.2rem 0 .4rem}
.dd .ct{padding-top:4px}
.go{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 26px;margin:.4rem 0 1rem}
.go div{border-top:3px solid var(--c);padding-top:8px}
.go h3{font-size:1rem;font-weight:700;margin:0 0 4px}
.go p{font-size:.92rem;line-height:1.75;margin:0}
.go a{white-space:nowrap;color:inherit;text-decoration:underline;text-decoration-color:rgba(127,127,127,.7);text-underline-offset:3px}.go a:hover{color:var(--red,#DC2A17)}
.btns,.post article h2#frentes{clear:none}.dd:not(.mais){clear:none;overflow:hidden}
@media(max-width:575px){.profile{float:right!important;width:36%!important;margin:4px 0 6px 14px!important}.og{padding:5px 7px 6px}.og p{margin-bottom:4px}.ogrid{gap:7px}.og .tl{flex:1 0 58px!important;height:48px!important}.og .tl.w{flex:2 0 92px!important}.og img{height:calc(44px / var(--sq,1))!important}}
@media(max-width:767px){.go{grid-template-columns:1fr;gap:12px}}
</style>

<p class="kicker">Mais de 15 anos na educação pública: <em>da sala de aula às redes, às secretarias e ao Ministério da Educação.</em></p>

<p class="lead">Sou Carlos Artur Guimarães, consultor de <strong>inovação, governança e transformação digital para a educação pública</strong>. Ajudo secretarias, o MEC, organismos multilaterais e institutos a levar uma política do desenho até a escola.</p>

<nav class="btns" aria-label="Contato e perfis">
  <a href="mailto:carlosarturguimaraes@protonmail.com"><i class="fa-solid fa-envelope" aria-hidden="true"></i>E-mail</a>
  <a href="https://www.linkedin.com/in/carlosarturguimaraes" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin" aria-hidden="true"></i>LinkedIn<span class="sr-only"> (abre em nova aba)</span></a>
  <a href="http://lattes.cnpq.br/8972138029785555" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>Lattes<span class="sr-only"> (abre em nova aba)</span></a>
</nav>
<p class="avail">Disponível para consultorias, assessorias técnicas e bancas. Base entre Natal e São Paulo.</p>

<h2 class="sec" id="frentes">O que faço</h2>

<div class="dd">
<details style="--c:#0E7C86"><summary><b>Inovação curricular e formação docente</b><span>Do currículo à formação de quem ensina: Recife, STEAM no MEC, PENSA-RN.</span></summary><div class="tx"><p>Pensamento computacional, BNCC Computação, STEAM, jogos digitais, EPT e itinerários formativos do Novo Ensino Médio, do currículo à formação de quem ensina. Exemplos: o currículo de Computação da rede municipal do Recife (<a href="{% link _projects/4_educacode.md %}">EducaCode</a>, com a OEI), o eixo STEAM com o MEC e o Banco Mundial e o PENSA-RN, programa estadual de formação docente em pensamento computacional. <em>Eixo: inovação.</em></p></div></details>
<details style="--c:#0E7C86"><summary><b>Recursos educacionais digitais e EAD</b><span>Livro didático, material e cursos: PNLD 2027, IMD/UFRN e IFRN.</span></summary><div class="tx"><p>Material didático, livro didático e cursos a distância desenhados para ensinar com tecnologia. Exemplos: a coleção Educação Digital do PNLD 2027 (Hachura e ImagiMaker) e quase uma década de EAD no <a href="{% link _projects/6_imd.md %}">IMD/UFRN</a> e no IFRN, coordenando tutoria e professores mediadores. <em>Eixo: inovação.</em></p></div></details>
<details style="--c:#DC2A17"><summary><b>Governança de dados e de TI (EMIS)</b><span>Papéis, modelo de dados e LGPD: Gestão Presente e SGP 2.0.</span></summary><div class="tx"><p>Diagnóstico de maturidade, modelo de dados, papéis e responsabilidades (RACI), interoperabilidade e LGPD desde o desenho. Exemplos: o <a href="{% link _projects/1_mec.md %}">Gestão Presente / SGP 2.0</a> (MEC/UNESCO), com a transição técnica até a internalização na Dataprev, e a integração de dados do Pé-de-Meia e da Busca Ativa Escolar. <em>Eixo: governança.</em></p></div></details>
<details style="--c:#DC2A17"><summary><b>Monitoramento, avaliação e aprendizagem (MEL)</b><span>Indicadores e avaliação: evasão no RS, Goiás 2050, SIGAE.</span></summary><div class="tx"><p>Matrizes de indicadores, linhas de base, monitoramento de programas e avaliação de resultados, com Saeb, Ideb e Censo Escolar como matéria-prima. Exemplos: a redução da evasão escolar (OEI/SEDUC-RS), os cenários do <a href="{% link _projects/3_goias.md %}">Goiás 2050</a> (Instituto Sapien) e o catálogo de indicadores do SIGAE (Instituto Unibanco). <em>Eixo: governança.</em></p></div></details>
<details style="--c:#1b1b4d"><summary><b>Tecnologias digitais e produtos públicos</b><span>Da demanda da rede ao sistema em operação: Ceará, Brasscom, SIGAE.</span></summary><div class="tx"><p>Transformação digital de redes e de serviços públicos, com gestão de produto e de projetos, da demanda da rede ao sistema em operação. Exemplos: o Ceará Mais Digital (SEPLAG-CE/BID), o Escola Digital e Conectada (Brasscom) e o trabalho de Product Owner no <a href="{% link _projects/2_sigae.md %}">SIGAE</a>, produto de dados que apoia o Jovem de Futuro, e no SGP 2.0. <em>Eixo: transformação digital.</em></p></div></details>
<details style="--c:#1b1b4d"><summary><b>Dados e IA aplicada</b><span>Painéis, modelo de risco e IA que se pode auditar: SIGAE e TRILHA-IA.</span></summary><div class="tx"><p>Engenharia e ciência de dados, painéis e IA generativa auditável, com RAG, validação de saídas e governança editorial, para que o conteúdo produzido com IA possa ser revisado e rastreado. Exemplos: os pipelines, os painéis e o modelo de risco de evasão do SIGAE e o <a href="{% link _projects/5_trilhaia.md %}">TRILHA-IA</a>, motor de IA generativa para livro didático. <em>Eixo: transformação digital.</em></p></div></details>
</div>

<h2 class="sec" id="paginas">Conheça o trabalho</h2>

<div class="go">
  <div style="--c:#DC2A17"><h3 id="trajetoria">Trajetória</h3><p><a href="{{ '/trajetoria/' | relative_url }}">Visão geral</a> · <a href="{{ '/cenep/' | relative_url }}">CENEP</a> · <a href="{{ '/imd/' | relative_url }}">IMD/UFRN</a> · <a href="{{ '/gamedu/' | relative_url }}">GAMEDU</a> · <a href="{{ '/ensino-superior/' | relative_url }}">Ensino superior</a> · <a href="{{ '/curriculo-digital/' | relative_url }}">Currículo digital</a> · <a href="{{ '/dados-publicos/' | relative_url }}">Dados públicos</a></p></div>
  <div style="--c:#1b1b4d"><h3 id="formacao">Formação e pesquisa</h3><p><a href="{{ '/formacao/' | relative_url }}">Percurso e artigos</a> · <a href="{{ '/dissertacao/' | relative_url }}">Dissertação para ler na tela</a> · <a href="{{ '/publications/' | relative_url }}">Publicações</a> · <a href="{{ '/cv/' | relative_url }}">Currículo</a></p></div>
  <div style="--c:#0E7C86"><h3 id="recursos">Para ensinar</h3><p><a href="{{ '/recursos/' | relative_url }}">Recursos para baixar</a> · <a href="{{ '/cursos/' | relative_url }}">Cursos abertos</a> · <a href="{{ '/arrow/' | relative_url }}">Jogo Arrow</a> · <a href="{{ '/dissertacao/produto/' | relative_url }}">40 habilidades da BNCC</a> · <a href="{{ '/colossus/' | relative_url }}">Livro Colossus</a></p></div>
</div>

<h2 class="sec">Instituições com quem trabalhei</h2>

{% include org-wall.liquid %}

<h2 class="sec" id="mais">Saiba mais</h2>

<div class="dd mais">
<details id="como-trabalho" style="--c:#1b1b4d"><summary><b>Como trabalho</b><span>Diagnóstico, arquitetura, implantação e avaliação, em ciclo.</span></summary><div class="tx"><p>Inovar no que se ensina e em como se forma quem ensina, governar os dados que sustentam as decisões e conduzir a transformação digital com tecnologias que a rede consegue operar. Trabalho entre quem formula a política, quem opera os sistemas e quem presta contas, para que cada decisão possa ser auditada e cada mudança chegue de fato à sala de aula.</p><p>Em cada projeto, inovação, governança e transformação digital avançam juntas em quatro etapas encadeadas, e a última alimenta de novo a primeira:</p><ol class="st">
  <li><strong>Diagnóstico:</strong> o problema educacional a resolver, as fontes e os fluxos de dados e a maturidade de governança (DAMA-DMBOK, ISO/IEC 38500).</li>
  <li><strong>Arquitetura:</strong> desenho curricular e de dados, regras de negócio, interoperabilidade e papéis e responsabilidades (RACI), com LGPD desde o desenho.</li>
  <li><strong>Implantação:</strong> currículos, pipelines, sistemas e rotinas construídos com as equipes da rede, com formação de quem vai operar.</li>
  <li><strong>Monitoramento, avaliação e aprendizagem:</strong> catálogo de indicadores comparável, painéis para secretarias, regionais e escolas e ciclos de revisão que devolvem o que se aprendeu ao desenho da política.</li>
</ol></div></details>
<details id="resumo" style="--c:#1b1b4d"><summary><b>Trajetória em resumo</b><span>Da rede estadual do RN, em 2009, às consultorias para MEC, UNESCO, OEI e BID.</span></summary><div class="tx"><p>Comecei como professor da rede estadual do Rio Grande do Norte, na Educação Profissional e Tecnológica (EPT). De 2012 a 2021, atuei na educação a distância. No Instituto Metrópole Digital (IMD/UFRN), coordenei a tutoria e os professores mediadores em cursos técnicos, de graduação e de pós-graduação, produzi material didático para cursos técnicos a distância e coordenei projetos de jogos digitais e educação no GAMEDU (2014–2017). No IFRN, fui professor mediador e coordenador de tutoria (2018–2021). Nesse período, também passei pela UNIFACEX, pela SMS Natal e pela Kroton · Pitágoras.</p><p>De 2020 a 2025, levei essa base para dados, produto e política educacional no SmartMetropolis (IMD), no HUB-UnB/Ebserh, na Brasscom, com o MEC e o Banco Mundial, no Instituto Unibanco (SIGAE) e com a OEI no Recife (EducaCode). Desde 2025, atuo como consultor nos três eixos, em projetos com MEC e UNESCO (Gestão Presente / SGP 2.0), Hachura e ImagiMaker (TRILHA-IA), Tomara, Instituto Sapien (Goiás 2050), SEPLAG-CE e BID (Ceará Mais Digital) e OEI e SEDUC-RS (redução da evasão escolar).</p></div></details>
<details style="--c:#1b1b4d"><summary><b>Formação</b><span>Mestrado em tecnologias educacionais, duas graduações e MBA em redes.</span></summary><div class="tx"><p>A formação acompanha os três eixos: mestre em Inovação em Tecnologias Educacionais (PPGITE/UFRN), bacharel em Gestão de Políticas Públicas (UFRN), licenciado em Filosofia (UFRN) e com MBA em Redes de Computadores (ESAB). Em curso: Ciência de Dados (UNIVESP) e Residência em Inteligência Artificial (Eldorado e PUC-Campinas).</p></div></details>
<details style="--c:#1b1b4d"><summary><b>Competências técnicas</b><span>Nove grupos, do currículo à IA generativa.</span></summary><div class="tx"><div class="ct">
  <p class="ax" style="--c:#0E7C86;--o:0">Inovação</p>
  <p class="ax" style="--c:#DC2A17;--o:10">Governança</p>
  <p class="ax" style="--c:#1b1b4d;--o:20">Transformação Digital</p>

  <div class="cx" style="--c:#0E7C86;--o:1"><b>Currículo e Computação na escola</b><em>Políticas curriculares traduzidas em matrizes, frameworks e trilhas.</em><span>BNCC Computação · pensamento computacional · STEAM · EPT e itinerários formativos · jogos digitais · computação desplugada · Scratch e Scratch Jr · micro:bit · Arduino · Tinkercad · Teachable Machine</span></div>
  <div class="cx" style="--c:#DC2A17;--o:11"><b>Governança de dados e de TI</b><em>Quem decide, com que regra e com que padrão.</em><span>DAMA-DMBOK · ISO/IEC 38500 · COBIT 2019 · ITIL 4 · e-PING · EMIS · interoperabilidade · matriz RACI · critérios de prontidão · transição e internalização de sistemas</span></div>
  <div class="cx" style="--c:#1b1b4d;--o:21"><b>Produto e projetos</b><em>Da demanda da rede ao produto digital em operação.</em><span>Product Ownership · backlog e priorização · roadmap · PMBOK 7 · sprints · BPMN 2.0 · matriz de entregas, riscos e dependências · tradução de demandas em requisitos · migração de sistemas legados</span></div>

  <div class="cx" style="--c:#0E7C86;--o:2"><b>Formação docente e EAD</b><em>Formação a distância desenhada e operada em escala.</em><span>Moodle · tutoria e mediação pedagógica · coordenação de professores mediadores · trilhas formativas · formação docente com desenvolvimento de jogos digitais · formação de gestores · rotinas de adoção nas redes</span></div>
  <div class="cx" style="--c:#DC2A17;--o:12"><b>Proteção de dados e IA responsável</b><em>Conformidade e rastreabilidade desde o desenho.</em><span>LGPD · RIPD · privacidade desde a concepção · matriz de riscos · IA responsável · validação determinística de saídas · ontologia controlada · rubricas de avaliação de IA · governança editorial</span></div>
  <div class="cx" style="--c:#1b1b4d;--o:22"><b>Dados</b><em>Pipelines, modelos e painéis para a decisão.</em><span>Python (Pandas) · SQL avançado · R · GCP BigQuery · Apache Parquet · pipelines ETL/ELT · Scikit-learn · modelagem preditiva (risco de evasão) · séries temporais (Holt, ARIMA) · Looker · Power BI · microdados do Censo Escolar, Saeb, IBGE/PNAD, CAGED e RAIS</span></div>

  <div class="cx" style="--c:#0E7C86;--o:3"><b>Recursos educacionais digitais</b><em>Conteúdo didático pensado para ensinar com tecnologia.</em><span>PNLD · livro didático e coleções digitais · material didático para EAD · objetos de aprendizagem interativos · H5P · SCORM · cmi5 · xAPI · interoperabilidade editorial e pedagógica</span></div>
  <div class="cx" style="--c:#DC2A17;--o:13"><b>Monitoramento, avaliação e aprendizagem</b><em>Indicadores que mostram se a política chegou à escola.</em><span>matriz e catálogo de indicadores · indicadores compostos · linha de base e metas · learning analytics · rubricas e portfólio digital · índices de progresso (IPPC) · avaliação de programas · cenários de longo prazo · Saeb, Ideb e Censo Escolar</span></div>
  <div class="cx" style="--c:#1b1b4d;--o:23"><b>IA generativa e LLMs</b><em>Motores de IA ancorados em fonte e auditáveis.</em><span>modelos open-weight · pipelines multietapa · RAG híbrido (BGE-m3, BM25, Cross-Encoder) · sqlite-vec · ontologias · LoRA/QLoRA · Pydantic · JSON Schema</span></div>
</div></div></details>
</div>

<p class="close"><strong>Tem um projeto de inovação, governança ou transformação digital na sua rede ou no seu programa?</strong> Conte em poucas linhas o contexto e o prazo, e respondo com uma proposta de conversa.</p>

<p class="foot"><a href="{{ '/en/' | relative_url }}" hreflang="en">🌐 English</a></p>
