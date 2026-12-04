---
layout: about
title: sobre
permalink: /
alt: /en/
seo_title: Carlos Artur Guimarães — Ciência de Dados, governança e IA para a educação pública
subtitle: <strong>Ciência de Dados e IA para a educação pública</strong>, com governança desde a origem do dado

profile:
  align: right
  image: prof_pic.png
  image_circular: false
  more_info: >
    <p class="mi-lead">Ajudo secretarias de educação, o MEC, organismos multilaterais e institutos a inovar com tecnologia e dados, do currículo à sala de aula e da origem do dado ao painel de monitoramento.</p>
    <p class="mi-sub">Desenho, implemento e acompanho soluções que transformam dados educacionais em decisões auditáveis e em evidência de que a política chegou à escola.</p>
    <p class="mi-tags"><span>Inovação educacional</span><span>Tecnologias educacionais</span><span>IA aplicada</span><span>Monitoramento, avaliação e aprendizagem (MEL)</span><span>Governança de dados (EMIS)</span></p>
    <p class="mi-cta"><a href="mailto:carlosarturguimaraes@protonmail.com?subject=Conversa%20sobre%20um%20projeto"><i class="fa-solid fa-envelope" aria-hidden="true"></i>Conversar sobre um projeto</a></p>

selected_papers: false
social: true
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
/* competências */
.ct-wrap{margin:1rem 0 .6rem;border:1px solid rgba(127,127,127,.22);border-radius:10px;padding:0 14px}
.ct-wrap summary{cursor:pointer;font-weight:600;font-size:.9rem;padding:10px 0;list-style:none}
.ct-wrap summary::-webkit-details-marker{display:none}
.ct-wrap summary::after{content:" +";color:var(--red,#DC2A17);font-family:var(--mono,ui-monospace,monospace)}
.ct-wrap[open] summary::after{content:" −"}
.ct{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:10px 20px;padding:0 0 12px}
.cx b{font-size:.82rem}
.cx span{display:block;font-size:.75rem;opacity:.72;line-height:1.45;margin-top:2px}
.foot{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.9rem;margin:1rem 0 0}
@media(max-width:991px){.og{grid-column:span 12}.og .tiles{flex-wrap:wrap}.og .tl{flex:1 0 84px}.og .tl.w{flex:2 0 172px}}
@media(max-width:520px){.og .tiles{gap:5px}.og .tl{flex:1 0 70px;height:60px;padding:4px 5px}.og .tl.w{flex:2 0 145px}.og img{height:calc(56px / var(--sq,1))}}
@media(prefers-reduced-motion:reduce){.btns a{transition:none}}
/* bloco sob a foto (captação) */
.post .profile .more-info{font-family:inherit;text-align:left;margin-top:.75rem}
.post .profile .more-info p{display:block;margin:0 0 .55rem;font-family:inherit}
.post .profile .more-info .mi-lead{font-size:.9rem;line-height:1.5;font-weight:600}
.post .profile .more-info .mi-sub{font-size:.82rem;line-height:1.5;opacity:.85}
.post .profile .more-info .mi-tags{display:flex;flex-wrap:wrap;gap:4px}
.mi-tags span{font-family:var(--mono,ui-monospace,monospace);font-size:.62rem;letter-spacing:.03em;line-height:1.5;padding:2px 7px;border:1px solid rgba(127,127,127,.35);border-radius:999px}
.mi-cta a{display:inline-flex;align-items:center;gap:6px;font-size:.82rem;font-weight:600;padding:7px 14px;border-radius:999px;background:#DC2A17;color:#fff!important;text-decoration:none!important;transition:background .15s ease}
.mi-cta a:hover{background:#b8200f}
.fr a{color:inherit;text-decoration:underline;text-decoration-color:rgba(127,127,127,.55);text-underline-offset:2px}
/* etapas do método */
.st{margin:.2rem 0 .8rem;padding-left:1.3rem;font-size:.92rem;line-height:1.6;max-width:62rem}
.st li{margin-bottom:.25rem}
/* fechamento */
.close{font-size:.96rem;line-height:1.65;margin:1.4rem 0 .2rem;padding-top:.9rem;border-top:1px solid rgba(127,127,127,.18);clear:both}
</style>

<p class="kicker">Mais de 15 anos em tecnologia e inovação educacional: <em>da sala de aula às redes, às secretarias e ao Ministério da Educação.</em></p>

<p class="lead">Sou Carlos Artur Guimarães, <strong>consultor em inovação, tecnologia e dados para a educação pública</strong>. Comecei como professor, coordenei educação a distância, atuei em reformas curriculares e hoje ajudo a desenhar, implementar e monitorar políticas com dados confiáveis. Trabalho entre quem formula a política, quem opera os sistemas e quem presta contas, para que cada decisão possa ser auditada e cada mudança chegue de fato à escola. Meu trabalho se organiza em cinco frentes:</p>

<ol class="fr">
  <li style="--c:#1b1b4d"><b>Inovação educacional e curricular:</b> currículo e formação docente em pensamento computacional, BNCC Computação, STEAM, jogos digitais e itinerários formativos do Novo Ensino Médio. Exemplos: o currículo de Computação na rede municipal do Recife (<a href="{% link _projects/4_educacode.md %}">EducaCode</a>, com a OEI), o eixo STEAM com o MEC e o Banco Mundial e o PENSA-RN, programa estadual de formação docente em pensamento computacional.</li>
  <li style="--c:#5A5A72"><b>Tecnologias educacionais:</b> ambientes virtuais, EAD e transformação digital de redes e serviços públicos, da coordenação de tutoria e de mediadores no <a href="{% link _projects/6_imd.md %}">IMD/UFRN</a> e no IFRN a programas como Escola Digital e Conectada (Brasscom) e Ceará Mais Digital (SEPLAG-CE/BID).</li>
  <li style="--c:#0E7C86"><b>IA aplicada à educação:</b> IA generativa auditável, com RAG, validação de saídas e governança editorial, para que o conteúdo produzido com IA possa ser revisado e rastreado. Exemplo: <a href="{% link _projects/5_trilhaia.md %}">TRILHA-IA</a>, motor de IA generativa para livro didático na coleção Educação Digital (Hachura e ImagiMaker, PNLD 2027).</li>
  <li style="--c:#1b1b4d"><b>Monitoramento, avaliação e aprendizagem (MEL):</b> matrizes de indicadores, linhas de base, monitoramento de programas e avaliação de resultados, com Saeb, Ideb e Censo Escolar como matéria-prima. Exemplos: o <a href="{% link _projects/2_sigae.md %}">SIGAE</a>, produto de dados que apoia o Jovem de Futuro (Instituto Unibanco), a redução da evasão escolar (OEI/SEDUC-RS) e o <a href="{% link _projects/3_goias.md %}">Goiás 2050</a> (Instituto Sapien).</li>
  <li style="--c:#DC2A17"><b>Governança de dados (EMIS):</b> diagnóstico de maturidade, modelo de dados, papéis e responsabilidades (RACI), interoperabilidade e LGPD desde o desenho. Exemplos: o <a href="{% link _projects/1_mec.md %}">Gestão Presente / SGP 2.0</a> (MEC/UNESCO) e a integração de dados do Pé-de-Meia e da Busca Ativa Escolar.</li>
</ol>

<h2 class="sec" id="como-trabalho">Como trabalho</h2>

<p class="sum">Cada projeto passa por quatro etapas encadeadas, e a última alimenta de novo a primeira:</p>

<ol class="st">
  <li><strong>Diagnóstico:</strong> o problema educacional a resolver, as fontes e os fluxos de dados e a maturidade de governança (DAMA-DMBOK, ISO/IEC 38500).</li>
  <li><strong>Arquitetura:</strong> modelo de dados, regras de negócio, interoperabilidade e papéis e responsabilidades (RACI), com LGPD desde o desenho.</li>
  <li><strong>Implantação:</strong> pipelines, sistemas e rotinas construídos com as equipes da rede, com formação de quem vai operar.</li>
  <li><strong>Monitoramento, avaliação e aprendizagem:</strong> catálogo de indicadores comparável, painéis para secretarias, regionais e escolas, e ciclos de revisão que devolvem o que se aprendeu ao desenho da política.</li>
</ol>

<h2 class="sec">Instituições com quem trabalhei</h2>

<p class="sum">Esse trabalho foi feito com governos, organismos multilaterais, terceiro setor, empresas e universidades:</p>

{% include org-wall.liquid %}

<h2 class="sec" id="trajetoria">Trajetória</h2>

<p class="sum">Comecei como professor da rede estadual do Rio Grande do Norte, na Educação Profissional e Tecnológica (EPT). De 2012 a 2021, atuei na educação a distância. No Instituto Metrópole Digital (IMD/UFRN), coordenei a tutoria e os professores mediadores em cursos técnicos, de graduação e de pós-graduação, produzi material didático para cursos técnicos a distância e coordenei projetos no GAMEDU, de jogos digitais e educação (2014–2017). No IFRN, fui professor mediador e coordenador de tutoria (2018–2021). Nesse período também passei pela UNIFACEX, pela SMS Natal e pela Kroton · Pitágoras.</p>

<p class="sum">De 2020 a 2025, trabalhei com dados, produto e política educacional no SmartMetropolis (IMD), no HUB-UnB/Ebserh, na Brasscom, com o MEC e o Banco Mundial, no Instituto Unibanco (SIGAE) e com a OEI no Recife (EducaCode). Desde 2025, atuo em consultoria de governança de dados, MEL e IA, em projetos com MEC e UNESCO (Gestão Presente / SGP 2.0), Hachura e ImagiMaker (TRILHA-IA), Tomara, Instituto Sapien (Goiás 2050), SEPLAG-CE e BID (Ceará Mais Digital) e OEI e SEDUC-RS (redução da evasão escolar).</p>

<h2 class="sec" id="formacao">Formação</h2>

<p class="sum">Mestre em Inovação em Tecnologias Educacionais (PPGITE/UFRN), bacharel em Gestão de Políticas Públicas (UFRN), licenciado em Filosofia (UFRN) e com MBA em Redes de Computadores (ESAB). Em curso: Ciência de Dados (UNIVESP) e Residência em Inteligência Artificial (Eldorado e PUC-Campinas).</p>

<details class="ct-wrap">
<summary>Competências técnicas</summary>
<div class="ct">
  <div class="cx"><b>Engenharia de dados</b><span>Python (Pandas) · SQL avançado · R · GCP BigQuery · Apache Parquet · pipelines ETL/ELT · microdados governamentais · migração de sistemas legados</span></div>
  <div class="cx"><b>Estatística, modelagem e avaliação</b><span>Scikit-learn · modelagem preditiva (risco de evasão) · séries temporais (Holt, ARIMA) · cenários de longo prazo · learning analytics · indicadores compostos</span></div>
  <div class="cx"><b>Visualização e BI</b><span>Looker · Power BI · painéis executivos para secretarias · painéis territoriais · catálogo de indicadores</span></div>
  <div class="cx"><b>Fontes e bases</b><span>IBGE · PNAD · CAGED · RAIS · IDEB · IPEA · OCDE/PISA · PNUD · Banco Mundial · análise por município e região</span></div>
  <div class="cx"><b>IA generativa e LLMs</b><span>modelos open-weight · pipelines multietapa · RAG híbrido (BGE-m3, BM25, Cross-Encoder) · sqlite-vec · ontologias · LoRA/QLoRA · Pydantic · JSON Schema · IA responsável</span></div>
  <div class="cx"><b>Governança de dados e de TI</b><span>DAMA-DMBOK · ISO/IEC 38500 · COBIT 2019 · ITIL 4 · LGPD/RIPD · e-PING · EMIS · matriz de riscos · critérios de prontidão</span></div>
  <div class="cx"><b>Produto e projetos</b><span>Product Ownership · backlog e priorização · PMBOK 7 · sprints · BPMN 2.0 · formação de gestores</span></div>
  <div class="cx"><b>Currículo e plataformas</b><span>BNCC Computação · pensamento computacional · EPT · STEAM · PNLD · Moodle · H5P · SCORM · cmi5 · xAPI · Scratch · micro:bit · Arduino</span></div>
</div>
</details>

<p class="close"><strong>Tem um projeto de inovação, tecnologia ou dados na sua rede ou no seu programa?</strong> Conte em poucas linhas o contexto e o prazo, e respondo com uma proposta de conversa.</p>

<nav class="btns" aria-label="Contato e perfis">
  <a href="mailto:carlosarturguimaraes@protonmail.com"><i class="fa-solid fa-envelope" aria-hidden="true"></i>E-mail</a>
  <a href="https://www.linkedin.com/in/carlosarturguimaraes" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin" aria-hidden="true"></i>LinkedIn<span class="sr-only"> (abre em nova aba)</span></a>
  <a href="http://lattes.cnpq.br/8972138029785555" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>Lattes<span class="sr-only"> (abre em nova aba)</span></a>
</nav>
<p class="avail">Disponível para consultorias, assessorias técnicas e bancas. Base entre Natal e São Paulo.</p>

<p class="foot"><a href="{{ '/en/' | relative_url }}" hreflang="en">🌐 English</a></p>
