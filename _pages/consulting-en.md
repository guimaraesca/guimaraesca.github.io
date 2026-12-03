---
layout: page
title: consulting
permalink: /en/consulting/
nav: false
lang: en
alt: /consultoria/
description: "Three practice areas, three audiences: recurring problems, tested answers and the projects that prove them."
---

{% include accent-dark.liquid %}

<style>
.c-lead{font-size:1rem;line-height:1.65;margin:0 0 1rem}
/* abas das frentes */
.ftabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 1rem}
.ftab{all:unset;box-sizing:border-box;cursor:pointer;border:1px solid rgba(127,127,127,.3);border-top:4px solid var(--c);border-radius:10px;padding:10px 13px;transition:background .15s ease}
.ftab b{display:block;font-size:.98rem;color:var(--c)}
.ftab span{display:block;font-size:.74rem;opacity:.7;line-height:1.35;margin-top:2px}
.ftab:hover{background:rgba(127,127,127,.07)}
.ftab[aria-selected="true"]{background:var(--c);border-color:var(--c)}
.ftab[aria-selected="true"] b,.ftab[aria-selected="true"] span{color:#fff;opacity:1}
.ftab:focus-visible{outline:2px solid var(--c);outline-offset:2px}
html[data-theme="dark"] .ftab[aria-selected="true"] b,html[data-theme="dark"] .ftab[aria-selected="true"] span{color:#14142b}
.js .fpanel[hidden]{display:none}
.fpanel{border-left:4px solid var(--c);padding:2px 0 4px 16px;margin:0 0 1.4rem;scroll-margin-top:80px}
.js .fpanel h2{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.c-q{font-weight:700;font-size:1.02rem;margin:0 0 .35rem}
.c-txt{font-size:.92rem;line-height:1.62;margin:0 0 .8rem;opacity:.9}
.mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 .9rem}
.mcell{border:1px solid rgba(127,127,127,.25);border-top:3px solid var(--c);border-radius:10px;padding:11px 13px}
.mcell .pub{display:block;font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;letter-spacing:.07em;text-transform:uppercase;color:var(--c)}
.mcell .q{display:block;font-style:italic;font-size:.8rem;opacity:.85;margin:4px 0 6px}
.mcell p{font-size:.79rem;opacity:.82;line-height:1.45;margin:0}
/* provas */
.fproof{display:grid;grid-template-columns:1fr 1fr;gap:6px 22px}
.sub{font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;letter-spacing:.09em;text-transform:uppercase;opacity:.75;margin:0 0 2px}
.crow{display:grid;grid-template-columns:104px 1fr;gap:12px;align-items:center;text-decoration:none;color:inherit;padding:7px 0;border-top:1px solid rgba(127,127,127,.15);scroll-margin-top:80px}
.sub + .crow{border-top:0}
.pz{position:relative;width:104px;aspect-ratio:1/1;display:flex;flex-direction:column;gap:3px;align-items:center;justify-content:center;padding:13px 17px;background:#fff;-webkit-mask:url("/assets/img/piece.svg") center/100% 100% no-repeat;mask:url("/assets/img/piece.svg") center/100% 100% no-repeat;transition:transform .18s ease,filter .2s ease}
.crow:hover .pz{transform:translateY(-4px) rotate(-3deg) scale(1.05);filter:drop-shadow(0 8px 11px rgba(0,0,0,.26))}
.pz .ring{position:absolute;inset:0;pointer-events:none;-webkit-mask:url("/assets/img/piece.svg") center/100% 100% no-repeat;mask:url("/assets/img/piece.svg") center/100% 100% no-repeat;box-shadow:inset 0 0 0 2.5px var(--c)}
.pz img{max-width:100%;max-height:100%;min-height:0;object-fit:contain}
.pz.duo img{max-height:47%}
.pz.duo i{display:block;width:60%;height:1px;background:rgba(0,0,0,.18);flex:none}
.ctl{display:block;font-weight:700;font-size:.86rem;line-height:1.2}
.crow:hover .ctl{color:var(--c)}
.cd{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.75rem;opacity:.74;line-height:1.4;margin-top:2px}
.ctx .pub{display:inline-block;font-family:var(--mono,ui-monospace,monospace);font-size:.55rem;letter-spacing:.05em;text-transform:uppercase;color:var(--c);border:1px solid var(--c);border-radius:999px;padding:1px 7px;margin-top:4px}
.elist{list-style:none;margin:0;padding:0}
.elist li{scroll-margin-top:80px}
.elist li + li{border-top:1px solid rgba(127,127,127,.12)}
.elist summary{display:grid;grid-template-columns:132px 1fr 14px;gap:10px;align-items:center;padding:6px 0;cursor:pointer;list-style:none}
.elist summary::-webkit-details-marker{display:none}
.elist summary::after{content:"+";font-family:var(--mono,ui-monospace,monospace);color:var(--c);text-align:center;transition:transform .2s ease}
.elist details[open] summary::after{transform:rotate(45deg)}
.syms{display:flex;gap:5px;height:50px}
.sym{flex:1 1 0;min-width:0;height:50px;border-radius:8px;background:#fff;border:1px solid rgba(127,127,127,.25);display:flex;align-items:center;justify-content:center;padding:4px 5px;overflow:hidden}
.sym img{max-width:100%;max-height:100%;object-fit:contain}
.sym i{font-size:1.1rem;color:var(--c)}
.en{display:block;font-weight:600;font-size:.8rem;line-height:1.2}
.en em{font-style:normal;font-family:var(--mono,ui-monospace,monospace);font-size:.64rem;opacity:.75;margin-left:4px}
.er{display:block;font-size:.72rem;opacity:.72;line-height:1.35;margin-top:1px}
.er b{font-weight:600;color:var(--c)}
.elist summary:hover .en,.elist details[open] .en{color:var(--c)}
.ed{margin:0 0 8px 142px;padding:7px 10px;border-left:2px solid var(--c);background:rgba(127,127,127,.06);border-radius:0 8px 8px 0;font-size:.76rem;line-height:1.5}
.ed p{margin:0 0 3px}
.cvl{font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;letter-spacing:.05em;text-transform:uppercase}
/* filtro por público */
.aud-f{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 .9rem}
.aud-f span{font-family:var(--mono,ui-monospace,monospace);font-size:.62rem;letter-spacing:.08em;text-transform:uppercase;opacity:.75;margin-right:2px}
.af{all:unset;cursor:pointer;font-size:.76rem;border:1px solid rgba(127,127,127,.35);border-radius:999px;padding:4px 12px}
.af:hover{border-color:#DC2A17}
.af[aria-pressed="true"]{background:#DC2A17;border-color:#DC2A17;color:#fff}
.af:focus-visible{outline:2px solid #DC2A17;outline-offset:2px}
.mcell,.crow,.elist li{transition:opacity .2s ease}
.filtering .dim{opacity:.28}
.filtering .mcell.hit{box-shadow:0 0 0 2px var(--c)}
.sc{display:block;font-family:var(--mono,ui-monospace,monospace);font-size:.64rem;letter-spacing:.02em;color:var(--c);margin-top:3px}
/* modo de trabalho */
.how{border-top:1px solid rgba(127,127,127,.2);padding-top:1rem}
.how h2,.talk h2{font-size:1.02rem;font-weight:700;margin:0 0 .7rem}
.steps{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;counter-reset:s;margin:0 0 1.2rem}
.step{position:relative;border:1px solid rgba(127,127,127,.25);border-radius:10px;padding:11px 13px;display:flex;flex-direction:column;gap:3px}
.step::before{counter-increment:s;content:"0" counter(s);font-family:var(--mono,ui-monospace,monospace);font-size:.68rem;font-weight:700;color:var(--red,#DC2A17)}
.step:not(:last-child)::after{content:"\2192";position:absolute;right:-18px;top:50%;transform:translateY(-50%);color:var(--red,#DC2A17);font-size:1rem}
.step b{font-size:.9rem}
.step span{font-size:.76rem;opacity:.75;line-height:1.4}
.step em{margin-top:auto;padding-top:6px;border-top:1px dashed rgba(127,127,127,.3);font-style:normal;font-size:.72rem;font-weight:600;line-height:1.35}
/* contato */
.talk{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;align-items:center;background:rgba(220,42,23,.06);border:1px solid rgba(220,42,23,.25);border-radius:12px;padding:16px 18px;margin:.2rem 0 .4rem}
.talk h2{margin-bottom:.35rem}
.talk p{font-size:.84rem;line-height:1.55;margin:0 0 .3rem;opacity:.88}
.talk .note{font-size:.72rem;opacity:.75;margin:0}
.talk-b{display:flex;flex-direction:column;gap:8px;align-items:stretch}
.talk-b a{text-align:center;font-family:var(--mono,ui-monospace,monospace);font-size:.74rem;padding:9px 14px;border-radius:999px;text-decoration:none!important}
.tb-p{background:#DC2A17;color:#fff!important}
.tb-s{border:1.5px solid #DC2A17;color:var(--red,#DC2A17)!important}
.tb-p:hover,.tb-s:hover{opacity:.86}
@media(max-width:860px){.talk{grid-template-columns:1fr}.step:not(:last-child)::after{content:"\2193";right:auto;left:50%;top:auto;bottom:-19px;transform:translateX(-50%)}.ftabs{gap:6px}.ftab{padding:8px 9px}.ftab b{font-size:.8rem;line-height:1.2}.ftab span{display:none}.mgrid,.fproof{grid-template-columns:1fr}.steps{grid-template-columns:1fr;gap:22px}}
@media(max-width:520px){.ed{margin-left:0}.elist summary{grid-template-columns:108px 1fr 14px}}
@media(prefers-reduced-motion:reduce){.pz{transition:none}}
</style>

<p class="c-lead">For organizations that need to turn education data into decisions — with reliable architecture, clear accountability for each data asset and evidence of results, including when the answer involves AI.</p>

<div class="aud-f" role="group" aria-label="Filter by audience">
  <span>For whom:</span>
  <button type="button" class="af" data-f="" aria-pressed="true">All</button>
  <button type="button" class="af" data-f="Governos" aria-pressed="false">Government and multilaterals</button>
  <button type="button" class="af" data-f="Terceiro setor" aria-pressed="false">Nonprofit</button>
  <button type="button" class="af" data-f="Setor privado" aria-pressed="false">Private sector</button>
</div>

<div class="ftabs" role="tablist" aria-label="Practice areas">
  <button class="ftab" role="tab" id="tab-td" aria-controls="transformacao-digital" style="--c:#DC2A17"><b>Digital Transformation</b><span>systems, data and governance</span></button>
  <button class="ftab" role="tab" id="tab-ed" aria-controls="educacao" style="--c:#1b1b4d"><b>Education</b><span>policy, curriculum and training</span></button>
  <button class="ftab" role="tab" id="tab-in" aria-controls="inovacao" style="--c:#0E7C86"><b>Innovation</b><span>AI, modeling and scenarios</span></button>
</div>

<section class="fpanel" id="transformacao-digital" role="tabpanel" aria-labelledby="tab-td" style="--c:#DC2A17">
  <h2>Digital Transformation</h2>
  <p class="c-q">Do your systems talk to each other? And does anyone know who is accountable for each piece of data?</p>
  <p class="c-txt">In education, digital transformation is less about technology and more about accountability: who owns each record, which rules guarantee its quality, how different platforms exchange information without loss or duplication. I start from a maturity assessment (DAMA-DMBOK, ISO/IEC 38500), design the governance matrix, readiness criteria and architecture, and follow implementation until the routine stands on its own.</p>
  <div class="mgrid">
    <div class="mcell" data-aud="Terceiro setor"><span class="pub">Nonprofit</span><span class="q">"Our funder asks about impact, and the answer is scattered across spreadsheets."</span><p>A single database, an indicator catalog and monitoring dashboards for boards, donors and accountability.</p></div>
    <div class="mcell" data-aud="Governos"><span class="pub">Government</span><span class="q">"We need to migrate a critical system without stopping operations."</span><p>Strengthening education management information systems (EMIS): governance, readiness, interoperability (e-PING) and data protection (LGPD).</p></div>
    <div class="mcell" data-aud="Setor privado"><span class="pub">Private sector</span><span class="q">"The data exists, but it never becomes a product."</span><p>Cloud architecture (BigQuery, Parquet), ETL/ELT pipelines and Product Ownership for scalable products.</p></div>
  </div>
  {% include fproof.liquid tid="t1" lang="en" %}
</section>

<section class="fpanel" id="educacao" role="tabpanel" aria-labelledby="tab-ed" style="--c:#1b1b4d">
  <h2>Education</h2>
  <p class="c-q">The policy is written. Is it reaching the classroom?</p>
  <p class="c-txt">Between the official document and the lesson there is curriculum to translate, teachers to train, resources to produce and results to track — and any link can break the chain. I keep that chain intact: from Brazil's Computing standards (BNCC) to curriculum matrices, training pathways and assessment tools; computational-thinking programs with equitable access; PNLD textbook collections with traceable curriculum alignment.</p>
  <div class="mgrid">
    <div class="mcell" data-aud="Terceiro setor"><span class="pub">Nonprofit</span><span class="q">"We want to bring Computing to more schools without losing quality."</span><p>Design and scale-up of computational-thinking programs, with evidence-based teacher training.</p></div>
    <div class="mcell" data-aud="Governos"><span class="pub">Government</span><span class="q">"We need to turn the national Computing standards into curriculum, training and indicators."</span><p>Digital education policy, program evaluation — including dropout reduction — and vocational education.</p></div>
    <div class="mcell" data-aud="Setor privado"><span class="pub">Private sector</span><span class="q">"We need a textbook collection that passes the national review, on time."</span><p>AI-assisted production with editorial governance: traceable curriculum alignment and structured review.</p></div>
  </div>
  {% include fproof.liquid tid="t2" lang="en" %}
</section>

<section class="fpanel" id="inovacao" role="tabpanel" aria-labelledby="tab-in" style="--c:#0E7C86">
  <h2>Innovation</h2>
  <p class="c-q">Before scaling AI, has anyone tested whether it is useful, safe and explainable?</p>
  <p class="c-txt">Lean pilots that produce evidence from the first cycle, and rigorous engineering: predictive and scenario modeling to anticipate risks such as dropout, and generative engines with hybrid document retrieval, ontologies, rubrics and deterministic validation — because a system that cannot be audited should not enter the school.</p>
  <div class="mgrid">
    <div class="mcell" data-aud="Terceiro setor"><span class="pub">Nonprofit</span><span class="q">"We need to prove the pilot works before asking for more funding."</span><p>Low-cost pilots, learning analytics and telemetry (xAPI) with evidence from the first cycle.</p></div>
    <div class="mcell" data-aud="Governos"><span class="pub">Government</span><span class="q">"We need to decide today with 2030 or 2050 in mind."</span><p>Predictive and scenario modeling, responsible AI and explainability for public decision-making.</p></div>
    <div class="mcell" data-aud="Setor privado"><span class="pub">Private sector</span><span class="q">"Our generative-AI product hallucinates, and we cannot audit it."</span><p>Production-ready generative engines: hybrid RAG, ontologies, rubrics and output validation.</p></div>
  </div>
  {% include fproof.liquid tid="t3" lang="en" %}
</section>

<section class="how" id="modo-de-trabalho">
  <h2>How I work</h2>
  <ol class="steps">
    <li class="step"><b>Assessment</b><span>Stakeholder interviews, review of systems and datasets, map of gaps and risks.</span><em>Deliverable: maturity report and risk map</em></li>
    <li class="step"><b>Design</b><span>Architecture, governance rules, indicators and theory of change.</span><em>Deliverable: governance matrix and implementation plan</em></li>
    <li class="step"><b>Implementation</b><span>Building with the teams, training and knowledge transfer.</span><em>Deliverable: pipelines, dashboards or AI engine in operation</em></li>
    <li class="step"><b>Evaluation</b><span>Usage and outcome indicators, adjustments and recommendations.</span><em>Deliverable: evaluation report and next steps</em></li>
  </ol>
</section>

<section class="talk" id="contato">
  <div>
    <h2>Let's talk about your project</h2>
    <p>Individual deliverable-based consulting, following the terms-of-reference format of international organizations · ongoing technical advisory · review panels, expert opinions and specialist review.</p>
    <p class="note">Scale figures in the cases describe the programs, not individual results. Detailed case pages are in Portuguese.</p>
  </div>
  <div class="talk-b">
    <a class="tb-p" href="mailto:carlosarturguimaraes@protonmail.com">carlosarturguimaraes@protonmail.com</a>
    <a class="tb-s" href="https://www.linkedin.com/in/carlosarturguimaraes" rel="noopener"><i class="fa-brands fa-linkedin" aria-hidden="true"></i> LinkedIn</a>
    <a class="tb-s" href="{{ '/cv/' | relative_url }}">CV (Portuguese)</a>
  </div>
</section>

<script>
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.ftab'));
  var panels=tabs.map(function(t){return document.getElementById(t.getAttribute('aria-controls'));});
  document.documentElement.classList.add('js');
  function select(i,focus){
    tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[j].hidden=!on;});
    if(focus)tabs[i].focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(i);history.replaceState(null,'','#'+panels[i].id);});
    t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();select((i+k+tabs.length)%tabs.length,true);}});
  });
  function fromHash(){
    var id=decodeURIComponent(location.hash.slice(1));var el=id&&document.getElementById(id);var idx=0;
    if(el){panels.forEach(function(p,j){if(p===el||p.contains(el))idx=j;});}
    select(idx);
    if(el&&panels.indexOf(el)<0){var d=el.querySelector('details');if(d)d.open=true;setTimeout(function(){el.scrollIntoView({block:'center'});},60);}
  }
  window.addEventListener('hashchange',fromHash);fromHash();
  var fbs=[].slice.call(document.querySelectorAll('.af'));
  fbs.forEach(function(b){b.addEventListener('click',function(){
    var f=b.getAttribute('data-f');
    fbs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});
    document.body.classList.toggle('filtering',!!f);
    [].slice.call(document.querySelectorAll('[data-aud]')).forEach(function(el){
      var a=el.getAttribute('data-aud')||'';var hit=!f||a===f;
      el.classList.toggle('dim',!hit);if(el.classList.contains('mcell'))el.classList.toggle('hit',!!f&&hit);
    });
  });});
})();
</script>
