---
layout: about
title: about
permalink: /en/
nav: false
lang: en
alt: /
seo_title: Carlos Artur Guimarães — Innovation, governance and digital transformation for public education
description: Carlos Artur Guimarães — consultant in innovation, governance and digital transformation for public education (curriculum innovation, data governance, monitoring and evaluation, digital public products, data and AI), for multilateral organizations, governments, nonprofits and private institutions, with a verifiable track record on projects with Brazil's Ministry of Education (MEC), UNESCO, the World Bank, IDB and OEI.
subtitle: <strong>Innovation, Governance and Digital Transformation</strong>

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

<p class="kicker">More than 15 years in public education: <em>from the classroom to school networks, education secretariats and Brazil's Ministry of Education.</em></p>

<p class="lead">I am Carlos Artur Guimarães, a consultant in <strong>innovation, governance and digital transformation for public education</strong>. I help education secretariats, Brazil's Ministry of Education, multilateral organizations and foundations take a policy from design to the school.</p>

<nav class="btns" aria-label="Contact and profiles">
  <a href="mailto:carlosarturguimaraes@protonmail.com"><i class="fa-solid fa-envelope" aria-hidden="true"></i>Email</a>
  <a href="https://www.linkedin.com/in/carlosarturguimaraes" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin" aria-hidden="true"></i>LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>
  <a href="http://lattes.cnpq.br/8972138029785555" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>Lattes<span class="sr-only"> (opens in a new tab)</span></a>
</nav>
<p class="avail">Available for consulting, technical advisory and review panels. Based between Natal and São Paulo.</p>

<h2 class="sec" id="frentes">What I do</h2>

<div class="dd">
<details style="--c:#0E7C86"><summary><b>Curriculum innovation and teacher training</b><span>From the curriculum to teacher training: Recife, STEAM at the Ministry, PENSA-RN.</span></summary><div class="tx"><p>Computational thinking, Brazil's Computing standards (BNCC Computação), STEAM, digital games, technical and vocational education and the learning pathways of the New Secondary School, from the curriculum to the training of those who teach. Examples: the Computing curriculum for Recife's municipal network (<a href="{% link _projects/4_educacode.md %}">EducaCode</a>, with OEI), the STEAM strand with the Ministry of Education and the World Bank, and PENSA-RN, a state teacher-training program in computational thinking. <em>Axis: innovation.</em></p></div></details>
<details style="--c:#0E7C86"><summary><b>Digital learning resources and distance learning</b><span>Textbooks, materials and online courses: PNLD 2027, IMD/UFRN and IFRN.</span></summary><div class="tx"><p>Learning materials, textbooks and online courses designed for teaching with technology. Examples: the Educação Digital collection for PNLD 2027 (Hachura and ImagiMaker) and almost a decade of distance learning at <a href="{% link _projects/6_imd.md %}">IMD/UFRN</a> and IFRN, coordinating tutors and mediating teachers. <em>Axis: innovation.</em></p></div></details>
<details style="--c:#DC2A17"><summary><b>Data and IT governance (EMIS)</b><span>Roles, data model and data protection: Gestão Presente and SGP 2.0.</span></summary><div class="tx"><p>Maturity assessment, data model, roles and responsibilities (RACI), interoperability and data protection by design (LGPD). Examples: <a href="{% link _projects/1_mec.md %}">Gestão Presente / SGP 2.0</a> (Ministry of Education/UNESCO), including the technical transition up to its insourcing at Dataprev, and data integration for Pé-de-Meia and Busca Ativa Escolar. <em>Axis: governance.</em></p></div></details>
<details style="--c:#DC2A17"><summary><b>Monitoring, evaluation and learning (MEL)</b><span>Indicators and evaluation: dropout in RS, Goiás 2050, SIGAE.</span></summary><div class="tx"><p>Indicator frameworks, baselines, program monitoring and results evaluation, with Saeb, Ideb and the School Census as raw material. Examples: school-dropout reduction (OEI/SEDUC-RS), the scenarios of <a href="{% link _projects/3_goias.md %}">Goiás 2050</a> (Instituto Sapien) and the SIGAE indicator catalog (Instituto Unibanco). <em>Axis: governance.</em></p></div></details>
<details style="--c:#1b1b4d"><summary><b>Digital technologies and public products</b><span>From the network's needs to a running system: Ceará, Brasscom, SIGAE.</span></summary><div class="tx"><p>Digital transformation of school networks and public services, with product and project management, from the network's needs to a system in operation. Examples: Ceará Mais Digital (SEPLAG-CE/IDB), Escola Digital e Conectada (Brasscom) and my work as Product Owner on <a href="{% link _projects/2_sigae.md %}">SIGAE</a>, a data product supporting Jovem de Futuro, and on SGP 2.0. <em>Axis: digital transformation.</em></p></div></details>
<details style="--c:#1b1b4d"><summary><b>Data and applied AI</b><span>Dashboards, risk models and auditable AI: SIGAE and TRILHA-IA.</span></summary><div class="tx"><p>Data engineering and data science, dashboards and auditable generative AI, with RAG, output validation and editorial governance, so that AI-produced content can be reviewed and traced. Examples: the SIGAE pipelines, dashboards and dropout-risk model, and <a href="{% link _projects/5_trilhaia.md %}">TRILHA-IA</a>, a generative-AI engine for textbooks. <em>Axis: digital transformation.</em></p></div></details>
</div>

<h2 class="sec">Institutions I have worked with</h2>

{% include org-wall.liquid lang="en" %}

<h2 class="sec" id="mais">Learn more</h2>

<div class="dd mais">
<details id="como-trabalho" style="--c:#1b1b4d"><summary><b>How I work</b><span>Diagnosis, architecture, implementation and evaluation, in a cycle.</span></summary><div class="tx"><p>Innovating in what is taught and in how teachers are trained, governing the data behind decisions and leading digital transformation with technologies the school network can actually run. I work between those who design policy, those who run the systems and those who are accountable for results, so that every decision can be audited and every change actually reaches the classroom.</p><p>In every project, innovation, governance and digital transformation move together through four linked stages, and the last one feeds back into the first:</p><ol class="st">
  <li><strong>Diagnosis:</strong> the educational problem to solve, data sources and flows, and governance maturity (DAMA-DMBOK, ISO/IEC 38500).</li>
  <li><strong>Architecture:</strong> curriculum and data design, business rules, interoperability and roles and responsibilities (RACI), with data protection by design.</li>
  <li><strong>Implementation:</strong> curricula, pipelines, systems and routines built with the network's teams, training the people who will run them.</li>
  <li><strong>Monitoring, evaluation and learning:</strong> a comparable indicator catalog, dashboards for secretariats, regional offices and schools, and review cycles that feed what was learned back into policy design.</li>
</ol></div></details>
<details id="resumo" style="--c:#1b1b4d"><summary><b>Career in brief</b><span>From the Rio Grande do Norte state network in 2009 to projects for the Ministry, UNESCO, OEI and the IDB.</span></summary><div class="tx"><p>I started as a teacher in the Rio Grande do Norte state network, in technical and vocational education. From 2012 to 2021, I worked in distance learning. At the Instituto Metrópole Digital (IMD/UFRN), I coordinated tutors and mediating teachers in technical, undergraduate and graduate programs, produced learning materials for online technical courses and coordinated digital games and education projects at GAMEDU (2014–2017). At IFRN, I was a mediating teacher and tutoring coordinator (2018–2021). In that period, I also worked at UNIFACEX, the Natal Health Department and Kroton · Pitágoras.</p><p>From 2020 to 2025, I took that foundation into data, product and education policy at SmartMetropolis (IMD), HUB-UnB/Ebserh, Brasscom, with the Ministry of Education and the World Bank, at Instituto Unibanco (SIGAE) and with OEI in Recife (EducaCode). Since 2025, I have worked as a consultant across the three axes, on projects with the Ministry of Education and UNESCO (Gestão Presente / SGP 2.0), Hachura and ImagiMaker (TRILHA-IA), Tomara, Instituto Sapien (Goiás 2050), SEPLAG-CE and the IDB (Ceará Mais Digital) and OEI and SEDUC-RS (reducing school dropout).</p></div></details>
<details style="--c:#1b1b4d"><summary><b>Education</b><span>Master's in educational technologies, two undergraduate degrees and an MBA in networks.</span></summary><div class="tx"><p>My education covers the three axes: Master's in Innovation in Educational Technologies (PPGITE/UFRN), bachelor's in Public Policy Management (UFRN), teaching degree in Philosophy (UFRN) and MBA in Computer Networks (ESAB). In progress: Data Science (UNIVESP) and a Residency in Artificial Intelligence (Eldorado and PUC-Campinas).</p></div></details>
<details style="--c:#1b1b4d"><summary><b>Technical skills</b><span>Nine groups, from curriculum to generative AI.</span></summary><div class="tx"><div class="ct">
  <p class="ax" style="--c:#0E7C86;--o:0">Innovation</p>
  <p class="ax" style="--c:#DC2A17;--o:10">Governance</p>
  <p class="ax" style="--c:#1b1b4d;--o:20">Digital transformation</p>

  <div class="cx" style="--c:#0E7C86;--o:1"><b>Curriculum and Computing in schools</b><em>Curriculum policies turned into frameworks, matrices and learning paths.</em><span>BNCC Computing · computational thinking · STEAM · vocational education and learning pathways · digital games · unplugged computing · Scratch and Scratch Jr · micro:bit · Arduino · Tinkercad · Teachable Machine</span></div>
  <div class="cx" style="--c:#DC2A17;--o:11"><b>Data and IT governance</b><em>Who decides, under which rule and to which standard.</em><span>DAMA-DMBOK · ISO/IEC 38500 · COBIT 2019 · ITIL 4 · e-PING · EMIS · interoperability · RACI matrix · readiness criteria · system transition and insourcing</span></div>
  <div class="cx" style="--c:#1b1b4d;--o:21"><b>Product and projects</b><em>From the network's needs to a digital product in operation.</em><span>Product Ownership · backlog and prioritization · roadmap · PMBOK 7 · sprints · BPMN 2.0 · delivery, risk and dependency matrix · translating needs into requirements · legacy-system migration</span></div>

  <div class="cx" style="--c:#0E7C86;--o:2"><b>Teacher training and distance learning</b><em>Online training designed and run at scale.</em><span>Moodle · tutoring and pedagogical mediation · coordination of mediating teachers · learning paths · teacher training through digital-game development · training of managers · adoption routines in school networks</span></div>
  <div class="cx" style="--c:#DC2A17;--o:12"><b>Data protection and responsible AI</b><em>Compliance and traceability by design.</em><span>LGPD · DPIA (RIPD) · privacy by design · risk matrix · responsible AI · deterministic output validation · controlled ontology · AI evaluation rubrics · editorial governance</span></div>
  <div class="cx" style="--c:#1b1b4d;--o:22"><b>Data</b><em>Pipelines, models and dashboards for decision-making.</em><span>Python (Pandas) · advanced SQL · R · GCP BigQuery · Apache Parquet · ETL/ELT pipelines · Scikit-learn · predictive modeling (dropout risk) · time series (Holt, ARIMA) · Looker · Power BI · microdata from the School Census, Saeb, IBGE/PNAD, CAGED and RAIS</span></div>

  <div class="cx" style="--c:#0E7C86;--o:3"><b>Digital learning resources</b><em>Learning content designed for teaching with technology.</em><span>PNLD · textbooks and digital collections · learning materials for distance learning · interactive learning objects · H5P · SCORM · cmi5 · xAPI · editorial and pedagogical interoperability</span></div>
  <div class="cx" style="--c:#DC2A17;--o:13"><b>Monitoring, evaluation and learning</b><em>Indicators that show whether policy reached the school.</em><span>indicator framework and catalog · composite indicators · baselines and targets · learning analytics · rubrics and digital portfolios · progress indices (IPPC) · program evaluation · long-term scenarios · Saeb, Ideb and the School Census</span></div>
  <div class="cx" style="--c:#1b1b4d;--o:23"><b>Generative AI and LLMs</b><em>AI engines grounded in sources and auditable.</em><span>open-weight models · multi-stage pipelines · hybrid RAG (BGE-m3, BM25, Cross-Encoder) · sqlite-vec · ontologies · LoRA/QLoRA · Pydantic · JSON Schema</span></div>
</div></div></details>
</div>

<p class="close"><strong>Do you have an innovation, governance or digital transformation project in your school network or program?</strong> Describe the context and timeline in a few lines, and I will reply with a proposal for a conversation.</p>

<p class="foot"><a href="{{ '/' | relative_url }}" hreflang="pt-BR">🌐 Português</a></p>
