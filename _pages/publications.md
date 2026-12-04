---
layout: page
permalink: /publications/
alt: /en/output/
title: produção
description: Pesquisa, ensino e extensão — artigos, o livro aberto Colossus e a base docente.
nav: false
nav_order: 2
---

{% include accent-dark.liquid %}

<style>
.kick{font-size:1.15rem;font-weight:700;line-height:1.35;margin:.1rem 0 .9rem}
.kick em{font-style:normal;color:var(--red,#DC2A17)}
.stats{display:grid;grid-template-columns:repeat(4,1fr) 1.4fr;gap:10px;margin:0 0 1.1rem}
.st{border:1px solid rgba(127,127,127,.25);border-radius:11px;padding:10px 12px}
.st b{display:block;font-size:1.9rem;line-height:1;color:var(--red,#DC2A17);font-weight:700}
.st span{display:block;font-family:var(--mono,ui-monospace,monospace);font-size:.6rem;letter-spacing:.07em;text-transform:uppercase;opacity:.75;margin-top:5px}
.st.lk{display:flex;flex-direction:column;justify-content:center;gap:5px}
.st.lk a{font-family:var(--mono,ui-monospace,monospace);font-size:.7rem;text-decoration:none;color:inherit;border-bottom:1.5px solid #DC2A17;align-self:flex-start;padding-bottom:1px}
.st.lk a:hover{color:var(--red,#DC2A17)}
.pgrid{display:grid;grid-template-columns:1.25fr 1fr;gap:16px;margin:0 0 1.2rem}
.col-card{border:1px solid rgba(127,127,127,.28);border-top:4px solid #DC2A17;border-radius:11px;padding:13px 15px;display:grid;grid-template-columns:92px 1fr;gap:14px}
.col-card > a img{width:92px;border-radius:4px;box-shadow:0 3px 10px rgba(0,0,0,.18)}
.col-card b.t{display:block;font-size:1rem}
.col-card p{font-size:.8rem;opacity:.82;line-height:1.5;margin:4px 0 8px}
.thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 9px}
.thumbs figure{margin:0}
.thumbs img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;border:1px solid rgba(127,127,127,.25);background:#fff}
.thumbs figcaption{font-size:.6rem;opacity:.75;line-height:1.25;margin-top:2px}
.col-card .lk{display:flex;flex-wrap:wrap;gap:6px}
.col-card .lk a{font-family:var(--mono,ui-monospace,monospace);font-size:.64rem;letter-spacing:.04em;border:1px solid #DC2A17;color:var(--red,#DC2A17);border-radius:999px;padding:2px 9px;text-decoration:none}
.col-card .lk a:hover{background:#DC2A17;color:#fff}
.side{display:grid;gap:12px;align-content:start}
.box{border:1px solid rgba(127,127,127,.25);border-radius:11px;padding:11px 14px}
.box h3{font-size:.86rem;font-weight:700;margin:0 0 7px;font-family:var(--mono,ui-monospace,monospace);letter-spacing:.06em;text-transform:uppercase;opacity:.8}
.ep{border-left:4px solid var(--c);padding:1px 0 1px 11px;margin:0 0 7px}
.ep:last-child{margin-bottom:0}
.ep b{display:block;font-size:.84rem}
.ep span{font-size:.76rem;opacity:.8;line-height:1.45}
.box ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.box li{display:grid;grid-template-columns:46px 1fr;gap:8px;font-size:.78rem;line-height:1.4}
.box li em{font-style:normal;font-family:var(--mono,ui-monospace,monospace);font-size:.64rem;opacity:.75;padding-top:2px}
.post article h2.sec{font-size:1.05rem;font-weight:700;margin:0 0 .4rem;padding-top:.9rem;border-top:1px solid rgba(127,127,127,.18)}
.th{display:flex;align-items:baseline;gap:8px;margin:.8rem 0 .1rem}
.th b{font-size:.92rem}
.th span{font-size:.74rem;opacity:.75}
.publications h2.bibliography{display:none}
.publications ol.bibliography{margin-bottom:0}
.publications ol.bibliography li{padding:.35rem 0;border-top:1px solid rgba(127,127,127,.12)}
.publications .abbr .badge{background:#1b1b4d!important;color:#fff!important;font-family:var(--mono,ui-monospace,monospace);letter-spacing:.04em}
html[data-theme="dark"] .publications .abbr .badge{background:#3a3a8c!important}
.publications .row{margin-bottom:0}
@media(max-width:860px){.stats{grid-template-columns:repeat(2,1fr)}.st.lk{grid-column:span 2;flex-direction:row;flex-wrap:wrap;gap:12px}.pgrid{grid-template-columns:1fr}}
@media(max-width:480px){.col-card{grid-template-columns:1fr}.col-card > a img{width:84px}}
</style>

<p class="kick">Pesquisa aplicada que alimenta a consultoria: <em>pensamento computacional, formação docente e dados educacionais</em>.</p>

<div class="stats">
  <div class="st"><b>14</b><span>citações</span></div>
  <div class="st"><b>2</b><span>índice-h</span></div>
  <div class="st"><b>5</b><span>artigos</span></div>
  <div class="st"><b>36</b><span>capítulos · Colossus</span></div>
  <div class="st lk">
    <a href="https://scholar.google.com/citations?user=XfzydjwAAAAJ" target="_blank" rel="noopener">Google Acadêmico ↗</a>
    <a href="https://orcid.org/0000-0003-0885-3916" target="_blank" rel="noopener">ORCID ↗</a>
    <a href="http://lattes.cnpq.br/8972138029785555" target="_blank" rel="noopener">Lattes ↗</a>
  </div>
</div>

<div class="pgrid">
  <div class="col-card">
    <a href="{{ '/colossus/' | relative_url }}"><img src="{{ '/assets/img/colossus/capa.svg' | relative_url }}" alt="Capa do livro Colossus"></a>
    <div>
      <b class="t">Colossus <span style="font-weight:400;opacity:.75;font-size:.8rem">· livro aberto · CC BY-SA 4.0</span></b>
      <p>Memorial pedagógico sobre pensamento computacional na Educação Básica, alinhado à BNCC Computação: 36 capítulos com atividades desplugadas e plugadas, do 1º ano ao Ensino Médio. Nasceu do grupo de estudos do CENEP-RN.</p>
      <div class="thumbs">
        <figure><img src="{{ '/assets/img/colossus/cap-ai-04.png' | relative_url }}" alt="Rotina da sala como algoritmo" loading="lazy"><figcaption>Algoritmos · anos iniciais</figcaption></figure>
        <figure><img src="{{ '/assets/img/colossus/cap-ef-03.png' | relative_url }}" alt="Padrões — anos finais" loading="lazy"><figcaption>Padrões · anos finais</figcaption></figure>
        <figure><img src="{{ '/assets/img/colossus/cap-ai-13.png' | relative_url }}" alt="Autoria com Scratch" loading="lazy"><figcaption>Scratch · anos iniciais</figcaption></figure>
      </div>
      <div class="lk">
        <a href="https://github.com/guimaraesca/colossus-livro/releases/latest/download/Colossus.pdf">PDF</a>
        <a href="https://github.com/guimaraesca/colossus-livro/releases/latest/download/Colossus.epub">EPUB</a>
        <a href="https://github.com/guimaraesca/colossus-livro/releases/latest/download/Colossus.html">HTML</a>
        <a href="https://github.com/guimaraesca/colossus-livro">repositório</a>
        <a href="{{ '/colossus/' | relative_url }}">sobre o livro →</a>
      </div>
    </div>
  </div>
  <div class="side">
    <div class="box">
      <h3>Ensino · pesquisa · extensão</h3>
      <div class="ep" style="--c:#5A5A72"><b>Ensino</b><span>Rede estadual (CENEP-RN), tutoria e mediação no IMD/UFRN, docência no IFRN e na UNIFACEX, coordenação de polo na Faculdade Pitágoras.</span></div>
      <div class="ep" style="--c:#DC2A17"><b>Pesquisa</b><span>Mestrado no PPGITE/UFRN sobre pensamento computacional e jogos digitais; PENSA-RN, programa estadual de formação docente.</span></div>
      <div class="ep" style="--c:#1b1b4d"><b>Extensão</b><span>EducaCode (Recife), Escola Digital e Conectada (Brasscom), Desafio GamEdu e o Colossus.</span></div>
    </div>
    <div class="box">
      <h3>Avaliação e orientação</h3>
      <ul>
        <li><em>2022</em><span>Avaliação de obras do <b>PNLD</b>, em consultoria à SEB/MEC via Banco Mundial.</span></li>
        <li><em>2014–21</em><span><b>Desafio GamEdu</b> (IMD/UFRN): participação em oito edições e coordenação de projetos no GAMEDU.</span></li>
        <li><em>2019</em><span>Orientação do projeto estudantil <b>Lucy</b> (IMD/UFRN), com menção honrosa num desafio do Google Play — o reconhecimento pertence ao projeto estudantil, não ao orientador.</span></li>
      </ul>
    </div>
  </div>
</div>

<h2 class="sec">Artigos</h2>

<div class="publications">
<div class="th"><b>Pensamento computacional e formação docente</b><span>3 trabalhos · RBIE (Qualis A2), EduComp/SBC, Metodologias e Aprendizado</span></div>
{% bibliography --query @*[tema=pc] %}
<div class="th"><b>Jogos digitais e dados educacionais</b><span>2 trabalhos · WIE/SBC, Ctrl+E/SBC</span></div>
{% bibliography --query @*[tema=dados] %}
</div>
