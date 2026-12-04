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
    <p>Ciência de Dados · IA aplicada · Governança (EMIS)</p>
    <p>Consultorias · assessorias técnicas · bancas</p>

selected_papers: false
social: true
announcements:
  enabled: false
latest_posts:
  enabled: false
exp:
  - {per: "2025–2026", inst: "MEC e UNESCO", title: "Gestão Presente / SGP 2.0", url: /projects/1_mec/, img: assets/img/case_mec.png, c: "#DC2A17", role: "Product Owner e consultor de governança", desc: "Governança e transição técnica de um sistema nacional de gestão escolar, até a internalização na Dataprev.", dado: "Cerca de 20,7 milhões de matrículas e 32,7 mil escolas"}
  - {per: "2023–2025", inst: "Instituto Unibanco", title: "SIGAE", url: /projects/2_sigae/, img: assets/img/case_sigae.png, c: "#DC2A17", role: "Analista de dados sênior e Product Owner", desc: "Pipelines com Saeb, Ideb e Censo Escolar, painéis para secretarias e modelo de risco de evasão.", dado: "Seis redes estaduais, 3 mil escolas, 120 mil usuários e mais de 50 gestores formados"}
  - {per: "2026–2027", inst: "OEI e SEDUC-RS", title: "Redução da evasão escolar", url: /consultoria/#e-oei-seduc-rs, logos: [assets/img/logos/rs.png, assets/img/logos/oei.png], logos_alt: [SEDUC-RS, OEI], c: "#1b1b4d", role: "Avaliação da política", desc: "Apoio à rede gaúcha em permanência escolar e nos indicadores de acompanhamento.", dado: "Projeto Proteção à Trajetória do Estudante, em andamento"}
  - {per: "2025–2026", inst: "Instituto Sapien", title: "Goiás 2050", url: /projects/3_goias/, img: assets/img/case_goias.png, c: "#0E7C86", role: "Frente de Capital Humano", desc: "Capital humano e cenários até 2050 para o planejamento público.", dado: "246 municípios, 10 regiões e 3 cenários"}
  - {per: "2024–2025", inst: "OEI e Prefeitura do Recife", title: "EducaCode", url: /projects/4_educacode/, img: assets/img/case_educacode.png, c: "#1b1b4d", role: "Consultor", desc: "Da diretriz municipal ao currículo de Computação, com formação docente e indicadores.", dado: "40 escolas e 50 clubes de programação"}
  - {per: "2025", inst: "Hachura e ImagiMaker", title: "TRILHA-IA, PNLD 2027", url: /projects/5_trilhaia/, img: assets/img/case_trilhaia.png, c: "#0E7C86", role: "Editor Geral", desc: "IA generativa com RAG híbrido, validação determinística e governança editorial para livro didático.", dado: "Schema JSON de 28 campos e rubrica de 10 dimensões"}
  - {per: "2012–2021", inst: "IMD/UFRN", title: "Tecnologia educacional e jogos", url: /projects/6_imd/, img: assets/img/case_imd.png, c: "#5A5A72", role: "Coordenação de tutoria e de projetos", desc: "Nove anos de EAD em escala, jogos digitais e formação docente: a base do que faço hoje.", dado: "8 edições do Desafio GamEdu"}
---

{% include accent-dark.liquid %}

<style>
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
.post article h2.sec,#experiencias,#como-trabalho,#formacao,#trajetoria{scroll-margin-top:80px}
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
.btns{display:flex;flex-wrap:nowrap;gap:8px;margin:1rem 0 .35rem;clear:both}
.btns a{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:.82rem;padding:7px 14px;border-radius:999px;border:1.5px solid rgba(127,127,127,.35);color:inherit;text-decoration:none!important;transition:border-color .15s ease,background .15s ease}
.btns a:hover{border-color:#DC2A17;background:rgba(220,42,23,.06)}
.btns a.ext{border-color:#1b1b4d}
html[data-theme="dark"] .btns a.ext{border-color:#8c9bff}
.btns i{font-size:.9rem}
.avail{font-size:.86rem;margin:0 0 .4rem}
.post article h2.sec{font-size:1.1rem;font-weight:700;margin:1.5rem 0 .75rem;padding-top:.9rem;border-top:1px solid rgba(127,127,127,.18);clear:both}
/* experiências */
.xp{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0;padding:0}
.xc{position:relative;display:grid;grid-template-columns:38% 1fr;border:1px solid rgba(127,127,127,.24);border-radius:12px;overflow:hidden;transition:border-color .15s ease}
.xc:hover,.xc:focus-within{border-color:var(--c)}
.xc .th{position:relative;min-height:128px;background:#f1eee7;border-right:3px solid var(--c)}
.xc .th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:left top}
.xc .th.lg{display:flex;align-items:center;justify-content:center;gap:8px;padding:30px 10px 12px;background:linear-gradient(140deg,var(--c),rgba(27,27,77,.55))}
.xc .th.lg .lgi{display:flex;align-items:center;justify-content:center;width:46%;max-width:72px;aspect-ratio:1;background:#fff;border-radius:9px;padding:6px}
.xc .th.lg img{position:static;width:100%;height:100%;object-fit:contain}
.xc .per{position:absolute;right:8px;top:8px;z-index:1;font-family:var(--mono,ui-monospace,monospace);font-size:.68rem;font-weight:700;background:var(--c);color:#fff;padding:2px 7px;border-radius:5px}
html[data-theme="dark"] .xc .per{color:#14142b}
.xc .tx{padding:10px 13px 11px;display:flex;flex-direction:column;gap:3px;min-width:0}
.xc .in{font-size:.74rem;font-weight:600;color:var(--c)}
.xc h3{font-size:.98rem;font-weight:700;margin:0;line-height:1.25}
.xc h3 a{color:inherit;text-decoration:none}
.xc h3 a::after{content:"";position:absolute;inset:0}
.xc h3 a:hover{text-decoration:underline;text-decoration-color:var(--c);text-underline-offset:3px}
.xc h3 a:focus-visible{outline:none}
.xc:has(h3 a:focus-visible){outline:2px solid var(--c);outline-offset:2px}
.xc .rl{font-size:.76rem;opacity:.8;line-height:1.35}
.xc .ds{font-size:.8rem;line-height:1.45;margin:2px 0 0}
.xc .dd{margin-top:auto;padding-top:5px;font-size:.78rem;font-weight:600;line-height:1.35}
.xc .dd::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c);margin-right:6px;vertical-align:1px}
/* instituições agrupadas */
.ogrid{display:grid;grid-template-columns:repeat(12,1fr);gap:10px}
.og{grid-column:span var(--span);border:1px solid rgba(127,127,127,.22);border-radius:11px;padding:8px 9px 9px}
.og p{font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;letter-spacing:.08em;text-transform:uppercase;opacity:.75;margin:0 0 6px}
.og .tiles{display:flex;gap:7px}
.og a{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:78px;background:#fff;border:1px solid rgba(127,127,127,.2);border-radius:9px;padding:6px 8px;text-decoration:none;transition:transform .15s ease,box-shadow .15s ease}
.og a.w{flex-grow:2}
.og a:hover{transform:translateY(-2px);box-shadow:0 5px 12px rgba(0,0,0,.16)}
.og img{height:calc(72px / var(--sq,1));width:auto;max-width:100%;max-height:100%;min-height:0;object-fit:contain}
.og a.t img{max-height:calc(100% - 15px)}
.og a .tg{font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;font-weight:700;letter-spacing:.06em;color:#1b1b4d;line-height:1}
.olink{font-size:.78rem;opacity:.75;margin:.5rem 0 0}
/* como trabalho */
.cw-in{font-size:.9rem;margin:0 0 .7rem}
.cw{list-style:none;counter-reset:s;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin:0;padding:0}
.cw li{counter-increment:s;position:relative;display:flex;flex-direction:column;gap:5px;padding:10px 0 0;border-top:3px solid var(--c)}
.cw li:not(:last-child)::after{content:"\2192";position:absolute;right:-17px;top:-13px;color:#DC2A17;font-size:.95rem;background:var(--global-bg-color,#fff);padding:0 2px}
.cw b{font-size:.92rem}
.cw b::before{content:counter(s) ". ";font-family:var(--mono,ui-monospace,monospace);color:var(--c)}
.cw span{font-size:.79rem;line-height:1.48;opacity:.88}
.cw em{font-style:normal;font-size:.77rem;line-height:1.4;margin-top:auto;padding:6px 8px;border-radius:6px;background:rgba(127,127,127,.08)}
.cw em strong{color:var(--c)}
/* formação */
.frm{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:6px 20px;margin:0;padding:0}
.frm li{font-size:.84rem;line-height:1.4;padding:6px 0 6px 12px;border-left:2px solid rgba(127,127,127,.3)}
.frm li span{opacity:.78}
/* trajetória por fases */
.phases{display:grid;grid-template-columns:repeat(3,1fr);gap:0}
.ph{position:relative;padding:0 14px 0 0}
.ph + .ph{padding-left:14px;border-left:1px dashed rgba(127,127,127,.3)}
.ph .bar{height:8px;background:var(--c);border-radius:4px;margin:0 0 8px}
.ph:first-child .bar{border-radius:4px 0 0 4px}.ph:last-child .bar{border-radius:0 4px 4px 0}
.ph .yr{font-family:var(--mono,ui-monospace,monospace);font-size:.66rem;font-weight:700;color:var(--c);letter-spacing:.04em}
.ph h3{font-size:.95rem;font-weight:700;margin:1px 0 7px}
.ph ul{list-style:none;margin:0;padding:0}
.ph li{display:grid;grid-template-columns:74px 1fr;gap:8px;font-size:.78rem;line-height:1.35;padding:4px 0;border-top:1px solid rgba(127,127,127,.12)}
.ph li em{font-style:normal;font-family:var(--mono,ui-monospace,monospace);font-size:.66rem;opacity:.75;padding-top:1px}
.ph li b{font-weight:600}
.ph li span{opacity:.75}
.ph li a{color:inherit;text-decoration:underline;text-decoration-color:var(--c);text-underline-offset:2px}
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
@media(max-width:991px){.og{grid-column:span 12}.og .tiles{flex-wrap:wrap}.og a{flex:1 0 84px}.og a.w{flex:2 0 172px}.cw{grid-template-columns:1fr 1fr;gap:18px 22px}.cw li:nth-child(2)::after{display:none}}
@media(max-width:860px){.xp,.frm,.phases{grid-template-columns:1fr}.frm{grid-template-columns:1fr 1fr}
 .ph,.ph + .ph{padding:0 0 12px;border-left:0}.ph .bar{border-radius:4px!important}}
@media(max-width:560px){.btns{flex-wrap:wrap}.cw,.frm{grid-template-columns:1fr}.cw li::after{display:none}.xc .th{min-height:0}.xc .th:not(.lg){display:flex;align-items:center;padding-top:26px}.xc .th:not(.lg) img{position:static;height:auto;aspect-ratio:1100/720}.xc .tx{padding:9px 10px 10px}}
@media(max-width:520px){.og .tiles{gap:5px}.og a{flex:1 0 70px;height:60px;padding:4px 5px}.og a.w{flex:2 0 145px}.og img{height:calc(56px / var(--sq,1))}}
@media(prefers-reduced-motion:reduce){.og a,.xc,.btns a{transition:none}.og a:hover{transform:none}}
</style>

<p class="kicker">Mais de 15 anos em tecnologia e inovação educacional: <em>da sala de aula às redes, às secretarias e ao Ministério da Educação.</em></p>

<p class="lead">Sou Carlos Artur Guimarães, <strong>consultor em tecnologia educacional, dados e IA para a educação pública</strong>. Minha trajetória se organiza em cinco frentes:</p>

<ol class="fr">
  <li style="--c:#5A5A72"><b>Tecnologia educacional e EAD:</b> coordenação de tutoria e de mediadores no IMD/UFRN e no IFRN, em cursos técnicos, de graduação e de pós-graduação.</li>
  <li style="--c:#1b1b4d"><b>Currículo e formação docente:</b> pensamento computacional, BNCC Computação, jogos digitais e itinerários formativos.</li>
  <li style="--c:#DC2A17"><b>Dados educacionais e governança:</b> EMIS, indicadores, LGPD e dados de avaliação (Saeb, Ideb e Censo Escolar).</li>
  <li style="--c:#1b1b4d"><b>Políticas públicas e avaliação de programas:</b> desenho, implementação e avaliação em redes, secretarias e no MEC.</li>
  <li style="--c:#0E7C86"><b>IA aplicada à educação:</b> IA generativa auditável, com RAG, validação de saídas e governança editorial.</li>
</ol>

<p class="lead">Atuei em ensino, pesquisa e extensão, do ensino técnico e médio ao superior: sala de aula, coordenação de EAD, artigos publicados e formações de extensão universitária (PENSA-RN, PROEX).</p>

<p class="lead">Programas e políticas em que atuei ou atuo: Novo Ensino Médio e seus itinerários formativos (STEAM, formação técnica e profissional), BNCC e BNCC Computação, PNLD, Gestão Presente, Jovem de Futuro, Pé de Meia e Busca Ativa Escolar (integração de dados), Escola Digital e Conectada e Ceará Mais Digital.</p>

<p class="lead">Trabalho na interface entre a formulação da política, a operação dos sistemas e a prestação de contas, com dados confiáveis e decisões que possam ser auditadas. Saeb, Ideb e Censo Escolar são matéria-prima do meu trabalho, do pipeline ao painel e à formação de quem vai usá-los. Base entre Natal e São Paulo.</p>

<nav class="btns" aria-label="Atalhos">
  <a href="#experiencias">Experiências</a>
  <a href="#como-trabalho">Como trabalho</a>
  <a href="#formacao">Formação</a>
  <a class="ext" href="https://www.linkedin.com/in/carlosarturguimaraes" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin" aria-hidden="true"></i>LinkedIn<span class="sr-only"> (abre em nova aba)</span></a>
  <a class="ext" href="http://lattes.cnpq.br/8972138029785555" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>Lattes<span class="sr-only"> (abre em nova aba)</span></a>
</nav>
<p class="avail">Disponível para consultorias, assessorias técnicas e bancas.</p>

<h2 class="sec" id="experiencias">Experiências</h2>

<ul class="xp">
{%- for x in page.exp %}
  <li class="xc" style="--c:{{ x.c }}">
    {%- if x.img %}
    <div class="th"><span class="per"><span class="sr-only">Período: </span>{{ x.per }}</span><img src="{{ x.img | relative_url }}" alt="" loading="lazy" width="1100" height="720"></div>
    {%- else %}
    <div class="th lg"><span class="per"><span class="sr-only">Período: </span>{{ x.per }}</span>{% for l in x.logos %}<span class="lgi"><img src="{{ l | relative_url }}" alt="{{ x.logos_alt[forloop.index0] }}" loading="lazy"></span>{% endfor %}</div>
    {%- endif %}
    <div class="tx">
      <span class="in">{{ x.inst }}</span>
      <h3><a href="{{ x.url | relative_url }}">{{ x.title }}</a></h3>
      <span class="rl">{{ x.role }}</span>
      <p class="ds">{{ x.desc }}</p>
      <p class="dd">{{ x.dado }}</p>
    </div>
  </li>
{%- endfor %}
</ul>

<h2 class="sec">Instituições com quem trabalhei</h2>

{% include org-wall.liquid %}
<p class="olink">Cada logo leva ao case, à experiência ou ao período correspondente. Projetos por frente na <a href="{{ '/consultoria/' | relative_url }}">consultoria</a>.</p>

<h2 class="sec" id="como-trabalho">Como trabalho</h2>

<p class="cw-in">Quatro etapas encadeadas: a saída de cada uma é a entrada da seguinte.</p>
<ol class="cw">
  <li style="--c:#5A5A72"><b>Diagnóstico</b><span>Mapeio fontes, fluxos de dados e maturidade de governança (DAMA-DMBOK, ISO/IEC 38500).</span><em><strong>Saída:</strong> inventário de fontes, riscos e lacunas.</em></li>
  <li style="--c:#1b1b4d"><b>Arquitetura</b><span>Defino modelo de dados, regras de negócio, interoperabilidade, papéis e responsabilidades (RACI), com LGPD desde o desenho.</span><em><strong>Saída:</strong> arquitetura e política de dados.</em></li>
  <li style="--c:#DC2A17"><b>Implantação</b><span>Construo pipelines ETL/ELT, sistemas e rotinas junto das equipes da rede, com critérios de prontidão e formação de quem opera.</span><em><strong>Saída:</strong> produto em operação e equipe autônoma.</em></li>
  <li style="--c:#0E7C86"><b>Indicadores</b><span>Catálogo de indicadores comparáveis, painéis para secretarias, regionais e escolas e monitoramento contínuo.</span><em><strong>Saída:</strong> evidência de que a mudança chegou à escola.</em></li>
</ol>

<h2 class="sec" id="formacao">Formação</h2>

<ul class="frm">
  <li><b>Mestrado em Inovação em Tecnologias Educacionais</b>, <span>PPGITE/UFRN</span></li>
  <li><b>Bacharelado em Ciência de Dados</b>, <span>UNIVESP (em curso)</span></li>
  <li><b>Residência em Inteligência Artificial</b>, <span>Eldorado e PUC-Campinas (em curso)</span></li>
  <li><b>Bacharelado em Gestão de Políticas Públicas</b>, <span>UFRN</span></li>
  <li><b>Licenciatura em Filosofia</b>, <span>UFRN</span></li>
  <li><b>MBA em Redes de Computadores</b>, <span>ESAB</span></li>
</ul>

<h2 class="sec" id="trajetoria">Trajetória</h2>

<div class="phases">
  <div class="ph" style="--c:#5A5A72">
    <div class="bar"></div><span class="yr">2009 — 2021</span>
    <h3>Sala de aula, EAD e gestão pública</h3>
    <ul>
      <li><em>2009–2014</em><p><b>CENEP-RN</b> <span>· professor da rede estadual</span></p></li>
      <li><em>2012–2021</em><p><b><a href="{{ '/projects/6_imd/' | relative_url }}">IMD/UFRN</a></b> <span>· coordenação de tutoria e de mediadores; GameLab e Desafio GamEdu</span></p></li>
      <li><em>2013–2015</em><p><b>UNIFACEX</b> <span>· docência em TI e Computação</span></p></li>
      <li><em>2014</em><p><b>SMS Natal</b> <span>· bolsista em gestão de políticas públicas (Mesa do SUS)</span></p></li>
      <li><em>2018–2021</em><p><b>IFRN</b> <span>· mediação e coordenação de tutoria EAD</span></p></li>
      <li><em>2019</em><p><b>Kroton · Pitágoras</b> <span>· coordenação geral de polo</span></p></li>
    </ul>
  </div>
  <div class="ph" style="--c:#1b1b4d">
    <div class="bar"></div><span class="yr">2020 — 2025</span>
    <h3>Dados, produto e política educacional</h3>
    <ul>
      <li><em>2020–2021</em><p><b>SmartMetropolis · IMD</b> <span>· analista de dados educacionais (índice IEST)</span></p></li>
      <li><em>2021–2022</em><p><b>HUB-UnB · Ebserh</b> <span>· TIC e ensino, via UNESCO</span></p></li>
      <li><em>2021–2026</em><p><b>Brasscom</b> <span>· Escola Digital e Conectada</span></p></li>
      <li><em>2022</em><p><b>MEC · Banco Mundial</b> <span>· STEAM e avaliação do PNLD</span></p></li>
      <li><em>2023–2025</em><p><b><a href="{{ '/projects/2_sigae/' | relative_url }}">Instituto Unibanco</a></b> <span>· Product Owner do SIGAE</span></p></li>
      <li><em>2024–2025</em><p><b><a href="{{ '/projects/4_educacode/' | relative_url }}">OEI · Recife</a></b> <span>· EducaCode</span></p></li>
    </ul>
  </div>
  <div class="ph" style="--c:#DC2A17">
    <div class="bar"></div><span class="yr">2025 — hoje</span>
    <h3>Consultoria em governança e IA</h3>
    <ul>
      <li><em>2025–2026</em><p><b><a href="{{ '/projects/1_mec/' | relative_url }}">MEC · UNESCO</a></b> <span>· governança de dados e SGP 2.0</span></p></li>
      <li><em>2025</em><p><b><a href="{{ '/projects/5_trilhaia/' | relative_url }}">Hachura · ImagiMaker</a></b> <span>· TRILHA-IA, PNLD 2027</span></p></li>
      <li><em>2025</em><p><b>Tomara</b> <span>· dados educacionais e EPT</span></p></li>
      <li><em>2025–2026</em><p><b><a href="{{ '/projects/3_goias/' | relative_url }}">Instituto Sapien</a></b> <span>· Goiás 2050</span></p></li>
      <li><em>2026–2027</em><p><b>SEPLAG-CE · BID</b> <span>· Ceará Mais Digital</span></p></li>
      <li><em>2026–2027</em><p><b>OEI · SEDUC-RS</b> <span>· redução da evasão escolar</span></p></li>
    </ul>
  </div>
</div>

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

<p class="foot"><span>Contato: <a href="mailto:carlosarturguimaraes@protonmail.com">carlosarturguimaraes@protonmail.com</a></span><a href="{{ '/en/' | relative_url }}" hreflang="en">🌐 English</a></p>
