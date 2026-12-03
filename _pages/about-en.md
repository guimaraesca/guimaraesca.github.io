---
layout: about
title: about
permalink: /en/
nav: false
lang: en
alt: /
seo_title: Carlos Artur Guimarães — Data Science, data governance and AI for public education
description: Carlos Artur Guimarães — technical consultant in education data governance (EMIS) and applied generative AI, for multilateral organizations, governments, nonprofits and private institutions, with a verifiable track record on projects with Brazil's Ministry of Education (MEC), UNESCO, the World Bank, IDB and OEI.
subtitle: <strong>Data Science and AI for public education</strong>, with governance from the data's origin

profile:
  align: right
  image: prof_pic.png
  image_circular: false
  more_info: >
    <p>Data Science · Applied AI · Data governance (EMIS)</p>
    <p>Consulting · technical advisory · review panels</p>

selected_papers: false
social: true
announcements:
  enabled: false
latest_posts:
  enabled: false
---

{% include accent-dark.liquid %}

<style>
.kicker{font-size:1.28rem;font-weight:700;line-height:1.3;margin:.1rem 0 .55rem;letter-spacing:-.01em}
.kicker em{font-style:normal;color:var(--red,#DC2A17)}
.lead{font-size:.98rem;line-height:1.65;margin:0 0 .65rem}
.svc{display:grid;grid-template-columns:1fr 1fr;gap:9px 16px;margin:0 0 1rem}
.svc div{display:grid;grid-template-columns:30px 1fr;gap:9px;align-items:start}
.svc i{font-size:1.05rem;color:var(--red,#DC2A17);text-align:center;padding-top:3px}
.svc p,.ph li p{margin:0}
.svc b{display:block;font-size:.86rem;line-height:1.25}
.svc span{display:block;font-size:.76rem;opacity:.75;line-height:1.4;margin-top:1px}
.hero-cta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 .4rem}
.btn-p,.btn-s{display:inline-block;font-family:var(--mono,ui-monospace,monospace);font-size:.74rem;letter-spacing:.03em;padding:8px 15px;border-radius:999px;text-decoration:none!important}
.btn-p{background:#DC2A17;color:#fff!important}
.btn-s{border:1.5px solid #DC2A17;color:var(--red,#DC2A17)!important}
.btn-p:hover,.btn-s:hover{opacity:.85}
.fmt{font-size:.74rem;opacity:.75;margin:0}
.post article h2.sec{font-size:1.1rem;font-weight:700;margin:1.4rem 0 .7rem;padding-top:.9rem;border-top:1px solid rgba(127,127,127,.18);clear:both}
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
/* formação */
.edu{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.ec{border:1px solid rgba(127,127,127,.22);border-radius:12px;padding:14px 15px 13px;display:flex;flex-direction:column;gap:7px;position:relative;overflow:hidden}
.ec::before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:var(--c)}
.ec .hd{display:flex;align-items:center;gap:10px}
.ec .ic{flex:none;width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:var(--c);color:#fff;font-size:1rem}
.ec h3{font-size:.98rem;font-weight:700;margin:0;line-height:1.2}
.ec h3 small{display:block;font-family:var(--mono,ui-monospace,monospace);font-weight:400;font-size:.6rem;letter-spacing:.07em;text-transform:uppercase;opacity:.75;margin-top:2px}
.ec ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.ec li{display:flex;justify-content:space-between;gap:8px;font-size:.76rem;line-height:1.3;padding:4px 8px;border-radius:6px;background:rgba(127,127,127,.08)}
.ec li em{font-style:normal;font-family:var(--mono,ui-monospace,monospace);font-size:.64rem;opacity:.7;white-space:nowrap}
.ec .gv{margin-top:auto!important}
.ec .gv{font-size:.78rem;line-height:1.45;opacity:.82;margin:0;padding-top:6px;border-top:1px dashed rgba(127,127,127,.3)}
.ec .gv b{color:var(--c)}
.axis-note{display:flex;align-items:center;gap:10px;margin:10px 0 0;font-size:.78rem}
.axis-note::before,.axis-note::after{content:"";flex:1;height:2px;background:linear-gradient(90deg,#5A5A72,#DC2A17,#1b1b4d);border-radius:2px;opacity:.55}
.axis-note span{font-family:var(--mono,ui-monospace,monospace);font-size:.64rem;letter-spacing:.07em;text-transform:uppercase;opacity:.75;white-space:nowrap}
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
.foot{font-size:.9rem;margin:.6rem 0 0}
@media(max-width:991px){.og{grid-column:span 12}.og .tiles{flex-wrap:wrap}.og a{flex:1 0 84px}.og a.w{flex:2 0 172px}}
@media(max-width:860px){.svc{grid-template-columns:1fr}.edu,.phases{grid-template-columns:1fr}.axis-note span{white-space:normal;text-align:center}
 .ph,.ph + .ph{padding:0 0 12px;border-left:0}.ph .bar{border-radius:4px!important}}
@media(max-width:520px){.og .tiles{gap:5px}.og a{flex:1 0 70px;height:60px;padding:4px 5px}.og a.w{flex:2 0 145px}.og img{height:calc(56px / var(--sq,1))}}
@media(prefers-reduced-motion:reduce){.og a{transition:none}}
</style>

<p class="kicker">Reliable education data, defensible decisions and <em>AI that can be audited</em>.</p>

<p class="lead">I am a technical consultant in <strong>Data Science, data governance and AI applied to public education</strong>. I work where ownership usually falls through the cracks — between those who design the policy, those who run the system and those who must account for results: I diagnose where information gets lost, design the architecture and the accountability rules for each data asset, implement alongside the teams and define the indicators that show whether change has reached the school.</p>

<p class="lead">The method has been tested in projects with <strong>Brazil's Ministry of Education (MEC), UNESCO, the World Bank, the IDB and OEI</strong>, state and municipal school networks, the nonprofit sector and national textbook programs (PNLD) — and it rests on more than a decade working inside public education, which remains the yardstick for what is feasible.</p>

<div class="svc">
  <div><i class="fa-solid fa-sitemap" aria-hidden="true"></i><p><b>Data governance and EMIS</b><span>Maturity assessment (DAMA-DMBOK, ISO/IEC 38500), roles and accountability, data protection (LGPD) and interoperability.</span></p></div>
  <div><i class="fa-solid fa-database" aria-hidden="true"></i><p><b>Data engineering and analytics</b><span>Cloud ETL/ELT pipelines, executive dashboards and predictive risk models, such as dropout.</span></p></div>
  <div><i class="fa-solid fa-cubes" aria-hidden="true"></i><p><b>Data products</b><span>Product Ownership of education systems: backlog, readiness criteria and technical transition.</span></p></div>
  <div><i class="fa-solid fa-robot" aria-hidden="true"></i><p><b>Auditable generative AI</b><span>Hybrid RAG, ontologies, evaluation rubrics and deterministic output validation.</span></p></div>
  <div><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i><p><b>Curriculum and teacher training</b><span>Brazil's Computing curriculum standards (BNCC), computational thinking, teacher training and PNLD textbooks.</span></p></div>
  <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><p><b>Program evaluation</b><span>Theory of change, indicators and results monitoring.</span></p></div>
</div>

<div class="hero-cta">
  <a class="btn-p" href="{{ '/en/consulting/' | relative_url }}">Practice areas and cases →</a>
  <a class="btn-s" href="mailto:carlosarturguimaraes@protonmail.com">Contact</a>
  <a class="btn-s" href="{{ '/cv/' | relative_url }}">CV (PT)</a>
</div>
<p class="fmt">Deliverable-based consulting (terms-of-reference format) · ongoing technical advisory · review panels and expert opinions</p>

<h2 class="sec">Institutions I have worked with</h2>

{% include org-wall.liquid lang="en" %}
<p class="olink">Each logo links to the related case, engagement or period. Projects by practice area under <a href="{{ '/en/consulting/' | relative_url }}">consulting</a>.</p>

<h2 class="sec">Education</h2>

<div class="edu">
  <div class="ec" style="--c:#5A5A72">
    <div class="hd"><span class="ic"><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i></span><h3>Philosophy<span class="sr-only"> — </span><small>evidence and ethics</small></h3></div>
    <ul><li>Teaching degree (Licenciatura) · UFRN <em>2005–2008</em></li></ul>
    <p class="gv"><b>In consulting:</b> evidence standards, explainability and usage limits that become safeguards in AI projects.</p>
  </div>
  <div class="ec" style="--c:#DC2A17">
    <div class="hd"><span class="ic"><i class="fa-solid fa-landmark" aria-hidden="true"></i></span><h3>Public Policy<span class="sr-only"> — </span><small>design and evaluation</small></h3></div>
    <ul><li>Bachelor's in Public Policy Management · UFRN <em>2012–2018</em></li></ul>
    <p class="gv"><b>In consulting:</b> theory of change, indicators, institutional arrangements and program evaluation.</p>
  </div>
  <div class="ec" style="--c:#1b1b4d">
    <div class="hd"><span class="ic"><i class="fa-solid fa-microchip" aria-hidden="true"></i></span><h3>Technology, Data and AI<span class="sr-only"> — </span><small>engineering and modeling</small></h3></div>
    <ul>
      <li>Master's · PPGITE/UFRN <em>2025</em></li>
      <li>AI Residency · Eldorado/PUC-Campinas <em>ongoing</em></li>
      <li>Bachelor's in Data Science · UNIVESP <em>ongoing</em></li>
      <li>MBA in Computer Networks · ESAB <em>2013</em></li>
    </ul>
    <p class="gv"><b>In consulting:</b> data engineering, statistical modeling, analytics and generative AI.</p>
  </div>
</div>
<p class="axis-note"><span>Common axis: public education · evidence · ethics · governance</span></p>

<h2 class="sec" id="trajetoria">Career</h2>

<div class="phases">
  <div class="ph" style="--c:#5A5A72">
    <div class="bar"></div><span class="yr">2009 — 2021</span>
    <h3>Classroom, distance learning and public management</h3>
    <ul>
      <li><em>2009–2014</em><p><b>CENEP-RN</b> <span>· teacher in the state school network</span></p></li>
      <li><em>2012–2021</em><p><b><a href="{{ '/projects/6_imd/' | relative_url }}">IMD/UFRN</a></b> <span>· coordination of online tutors and mediators; GameLab and GamEdu Challenge</span></p></li>
      <li><em>2013–2015</em><p><b>UNIFACEX</b> <span>· IT and Computing lecturer</span></p></li>
      <li><em>2014</em><p><b>Natal Health Department</b> <span>· public-policy management fellow (SUS coordination desk)</span></p></li>
      <li><em>2018–2021</em><p><b>IFRN</b> <span>· online mediation and tutoring coordination</span></p></li>
      <li><em>2019</em><p><b>Kroton · Pitágoras</b> <span>· learning-center general coordination</span></p></li>
    </ul>
  </div>
  <div class="ph" style="--c:#1b1b4d">
    <div class="bar"></div><span class="yr">2020 — 2025</span>
    <h3>Data, products and education policy</h3>
    <ul>
      <li><em>2020–2021</em><p><b>SmartMetropolis · IMD</b> <span>· education data analyst (IEST index)</span></p></li>
      <li><em>2021–2022</em><p><b>HUB-UnB · Ebserh</b> <span>· ICT and teaching, through UNESCO</span></p></li>
      <li><em>2021–2026</em><p><b>Brasscom</b> <span>· Connected Digital School</span></p></li>
      <li><em>2022</em><p><b>MEC · World Bank</b> <span>· STEAM and PNLD review</span></p></li>
      <li><em>2023–2025</em><p><b><a href="{{ '/projects/2_sigae/' | relative_url }}">Instituto Unibanco</a></b> <span>· Product Owner of SIGAE</span></p></li>
      <li><em>2024–2025</em><p><b><a href="{{ '/projects/4_educacode/' | relative_url }}">OEI · Recife</a></b> <span>· EducaCode</span></p></li>
    </ul>
  </div>
  <div class="ph" style="--c:#DC2A17">
    <div class="bar"></div><span class="yr">2025 — today</span>
    <h3>Governance and AI consulting</h3>
    <ul>
      <li><em>2025–2026</em><p><b><a href="{{ '/projects/1_mec/' | relative_url }}">MEC · UNESCO</a></b> <span>· data governance and SGP 2.0</span></p></li>
      <li><em>2025</em><p><b><a href="{{ '/projects/5_trilhaia/' | relative_url }}">Hachura · ImagiMaker</a></b> <span>· TRILHA-IA, PNLD 2027</span></p></li>
      <li><em>2025</em><p><b>Tomara</b> <span>· education data and vocational education</span></p></li>
      <li><em>2025–2026</em><p><b><a href="{{ '/projects/3_goias/' | relative_url }}">Instituto Sapien</a></b> <span>· Goiás 2050</span></p></li>
      <li><em>2026–2027</em><p><b>SEPLAG-CE · IDB</b> <span>· Ceará Mais Digital</span></p></li>
      <li><em>2026–2027</em><p><b>OEI · SEDUC-RS</b> <span>· school dropout reduction</span></p></li>
    </ul>
  </div>
</div>

<details class="ct-wrap">
<summary>Technical skills</summary>
<div class="ct">
  <div class="cx"><b>Data engineering</b><span>Python (Pandas) · advanced SQL · R · GCP BigQuery · Apache Parquet · ETL/ELT pipelines · government microdata · legacy-system migration</span></div>
  <div class="cx"><b>Statistics, modeling and evaluation</b><span>Scikit-learn · predictive modeling (dropout risk) · time series (Holt, ARIMA) · long-term scenarios · learning analytics · composite indicators</span></div>
  <div class="cx"><b>Visualization and BI</b><span>Looker · Power BI · executive dashboards for education departments · territorial dashboards · indicator catalogs</span></div>
  <div class="cx"><b>Sources and datasets</b><span>IBGE · PNAD · CAGED · RAIS · IDEB · IPEA · OECD/PISA · UNDP · World Bank · municipal and regional analysis</span></div>
  <div class="cx"><b>Generative AI and LLMs</b><span>open-weight models · multi-stage pipelines · hybrid RAG (BGE-m3, BM25, Cross-Encoder) · sqlite-vec · ontologies · LoRA/QLoRA · Pydantic · JSON Schema · responsible AI</span></div>
  <div class="cx"><b>Data and IT governance</b><span>DAMA-DMBOK · ISO/IEC 38500 · COBIT 2019 · ITIL 4 · LGPD/DPIA · e-PING · EMIS · risk matrix · readiness criteria</span></div>
  <div class="cx"><b>Product and projects</b><span>Product Ownership · backlog and prioritization · PMBOK 7 · sprints · BPMN 2.0 · training of managers</span></div>
  <div class="cx"><b>Curriculum and platforms</b><span>BNCC Computing · computational thinking · vocational education · STEAM · PNLD · Moodle · H5P · SCORM · cmi5 · xAPI · Scratch · micro:bit · Arduino</span></div>
</div>
</details>

<p class="foot"><strong>Available for consulting, technical advisory and review panels.</strong> <a href="mailto:carlosarturguimaraes@protonmail.com">carlosarturguimaraes@protonmail.com</a> · <a href="https://www.linkedin.com/in/carlosarturguimaraes" rel="noopener">LinkedIn</a> · <a href="{{ '/' | relative_url }}">🌐 Português</a></p>
