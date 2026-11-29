/* axon · profile.js — contexto do usuário: profissão × procedimento.
 * O usuário escolhe quem é (fisioterapeuta, médico, estudante, físico) e o procedimento (acupuntura,
 * eletroacupuntura, auriculoterapia, TENS…). A interface passa a mostrar só o que se relaciona ao
 * contexto (dock, ícones da área de trabalho, modalidades) e o painel "Seu contexto" reúne os atalhos.
 * Pode trocar a qualquer momento (chip na barra superior) ou ver tudo ("interface completa").
 * Guarda em localStorage (axon.profile.v1); aceita ?perfil=fisio&proc=tens na URL.
 * Não altera nenhum cálculo: só o que é exibido. Ferramenta de pesquisa e ensino — não é dispositivo médico. */
(function (g) {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = "axon.profile.v1";
  const A = () => g.AxonApp;

  // ---------------------------------------------------------------- profissões
  // dock: aplicativos da barra inferior · desk: ícones da área de trabalho · vari: mostra o cartão de variações teciduais
  const ROLES = {
    fisio: { n: "Fisioterapeuta", ic: "🩺", d: "Aplicação e dosagem: instrumento, paciente, protocolo, pontos e registro de testes.",
      dock: ["app1", "app2", "app4", "app8", "reflex", "sim", "updates"], desk: ["tray", "new", "card", "var", "poc"], vari: 1,
      quick: [["patientcard", "Cartão do paciente"], ["tests", "Registro de testes"], ["explain", "Explicação do cálculo"]] },
    med: { n: "Médico(a)", ic: "⚕", d: "Caso clínico, segurança, imagem e evidência: contraindicações, sistema nervoso central e literatura.",
      dock: ["app1", "app2", "app3", "app4", "app6", "app8", "reflex", "sim", "updates"], desk: ["new", "card", "tray", "var", "hist"], vari: 1,
      quick: [["patientcard", "Cartão do paciente"], ["imaging", "Imagem"], ["cns", "Sistema nervoso central"], ["book:seg", "Livro: segurança"]] },
    estud: { n: "Estudante", ic: "🎓", d: "Aprender o porquê: prova de conceito, livro, história, níveis de zoom e o assistente.",
      dock: ["app1", "app2", "app8", "reflex", "sim", "updates"], desk: ["poc", "hist", "tray", "new", "card"], vari: 0,
      quick: [["poc", "Prova de conceito (31 linhas)"], ["book:ler", "Livro: como ler"], ["history", "Linha do tempo"], ["guide", "Guia"]] },
    fis: { n: "Físico(a)", ic: "∂", d: "O modelo por dentro: equações, código, verificação, sensibilidade e variações de parâmetros.",
      dock: ["app1", "app2", "app3", "app4", "app5", "app6", "app8", "sim", "updates"], desk: ["math", "var", "poc", "hist", "tray", "new"], vari: 1,
      quick: [["mathdesc", "Análise do código"], ["variation:sens", "Sensibilidade a 10 parâmetros"], ["variation:sd", "Força-duração"], ["graph", "Grafo"]] }
  };
  // ---------------------------------------------------------------- procedimentos
  // mods: modalidades mostradas (a primeira é a padrão) · tray: instrumento · atlas: aba do atlas · sc: cenário em Variações · book: capítulo
  const PROCS = {
    acup: { n: "Acupuntura e acupressão", ic: "📍", mods: ["acu", "ea"], tray: "acu", atlas: "map", sc: "ea_2_100", book: "pontos",
      note: "A agulha sem corrente é representada pela estimulação mecânica focal (acupressão): o modelo não simula a mecânica da agulha. [PREMISSA]" },
    ea: { n: "Eletroacupuntura", ic: "⚡📍", mods: ["ea", "acu"], tray: "ea", atlas: "map", sc: "ea_2_100", book: "pontos" },
    aur: { n: "Auriculoterapia e taVNS", ic: "👂", mods: ["tavns", "acu"], tray: "tavns", atlas: "ear", sc: "tavns", book: "pontos",
      note: "Pontos auriculares segundo a GB/T 13734-2008; a estimulação elétrica da concha (taVNS) usa o ramo auricular do vago (Peuker e Filler, 2002)." },
    tens: { n: "TENS", ic: "〰", mods: ["tens", "ti"], tray: "tens", atlas: null, sc: "tens_conv", book: "dor" },
    scs: { n: "Estimulação medular e kHz", ic: "⫶", mods: ["scs", "ti", "tens"], tray: null, atlas: null, sc: "khfac", book: "limiar",
      note: "O bloqueio por kHz não é modelado no núcleo passivo: aparece só como contexto teórico em Variações." },
    us: { n: "Ultrassom focalizado", ic: "◎", mods: ["lifu", "opto"], tray: "lifu", atlas: null, sc: null, book: "modal" },
    histo: { n: "Histotripsia", ic: "💥", mods: ["hist", "lifu"], tray: "hist", atlas: null, sc: null, book: "histo",
      note: "Ablação irreversível por cavitação, não neuromodulação." },
    all: { n: "Todas as técnicas", ic: "✳", mods: null, tray: null, atlas: null, sc: null, book: "modal" }
  };
  const CARDS = { tray: "Bandeja", new: "Novo caso", card: "Paciente", math: "Análise", var: "Variações", poc: "Conceito", hist: "História" };

  let P = load();
  function load() {
    let p = null; try { p = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    try { const q = new URLSearchParams(location.search), r = q.get("perfil"), pr = q.get("proc");
      if ((r && (ROLES[r] || r === "all")) || (pr && PROCS[pr])) p = { role: ROLES[r] || r === "all" ? r : (p && p.role) || "all", proc: PROCS[pr] ? pr : (p && p.proc) || "all", full: false, url: true, askProc: !PROCS[pr] }; } catch (e) {}
    return p;
  }
  const save = () => { try { const { url, askProc, ...k } = P || {}; localStorage.setItem(KEY, JSON.stringify(k)); } catch (e) {} };
  const role = () => P && ROLES[P.role], proc = () => P && PROCS[P.proc];
  const label = () => !P ? "Escolher contexto" : `${role() ? role().ic + " " + role().n : "Interface completa"} · ${proc() ? proc().n : "todas"}`;

  // ---------------------------------------------------------------- aplicar à interface
  function hide(el, off) { if (off) el.setAttribute("data-ctxoff", ""); else el.removeAttribute("data-ctxoff"); }
  let busy = false;
  function apply() {
    if (busy) return; busy = true;
    try {
      const full = !P || P.full, R = role(), Pr = proc();
      document.body.dataset.ctxRole = P ? P.role : ""; document.body.dataset.ctxProc = P ? P.proc : "";
      document.body.classList.toggle("ctx-on", !full && !!P);
      $$("#dock button[data-app]").forEach(b => hide(b, !full && R && !R.dock.includes(b.dataset.app)));
      $$("#dkIcons [data-d]").forEach(b => hide(b, !full && R && !R.desk.includes(b.dataset.d)));
      const cur = A() && A().state && A().state.mod;
      $$('#rightBody [data-mod]').forEach(b => hide(b, !full && Pr && Pr.mods && !Pr.mods.includes(b.dataset.mod) && b.dataset.mod !== cur));
      const vc = $("#rightBody [data-key=params]"), vcard = vc && vc.nextElementSibling;
      if (vcard && vcard.querySelector("#vFat")) hide(vcard, !full && R && !R.vari);
      const chip = $("#ctxChip"); if (chip) { chip.querySelector("span").textContent = label(); chip.classList.toggle("full", full); }
    } finally { busy = false; }
  }
  let raf = 0; const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; apply(); }); };

  // modalidade e instrumento seguem o procedimento (se a atual não pertence a ele)
  function syncMod() {
    const Pr = proc();
    if (A() && Pr && Pr.mods && A().state && !Pr.mods.includes(A().state.mod)) { try { A().setMod(Pr.mods[0]); } catch (e) {} }
    if (g.AxonUI11 && Pr && Pr.tray) g.AxonUI11.TRAY.sel = Pr.tray;
  }
  function enter(p, opt) {
    opt = opt || {};
    P = Object.assign({ full: false }, p); save();
    syncMod();
    apply();
    if (A() && !opt.silent) { A().openApp("ctx"); render(A().body("ctx")); }
    document.dispatchEvent(new CustomEvent("axon:context", { detail: Object.assign({}, P) }));
  }

  // ---------------------------------------------------------------- escolha do contexto (dois passos)
  function picker(step) {
    let el = $("#ctxPick"); if (!el) { el = document.createElement("div"); el.id = "ctxPick"; el.className = "ctxpick"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Escolher o contexto de uso"); document.body.appendChild(el); }
    const tmp = picker.tmp = picker.tmp || { role: P && P.role !== "all" ? P.role : null, proc: P ? P.proc : null };
    step = step || (tmp.role ? 2 : 1);
    const card = (k, o, on, attr) => `<button class="ctxc${on ? " on" : ""}" ${attr}="${k}"><i>${o.ic}</i><b>${o.n}</b>${o.d ? `<small>${o.d}</small>` : ""}</button>`;
    el.innerHTML = `<div class="ctxbox"><div class="ctxsteps"><span class="${step === 1 ? "on" : "ok"}">1 · Quem é você</span><span class="${step === 2 ? "on" : ""}">2 · Procedimento</span></div>
      ${step === 1 ? `<h3>Como você vai usar o axon?</h3><p class="ctxsub">A interface mostra as funções do seu contexto. Dá para trocar depois, no topo da tela.</p>
        <div class="ctxgrid">${Object.entries(ROLES).map(([k, o]) => card(k, o, tmp.role === k, "data-r")).join("")}</div>
        <div class="ctxfoot"><button class="ctxlink" data-skip>Pular e usar a interface completa</button><span class="sp"></span><button class="ctxgo" data-next ${tmp.role ? "" : "disabled"}>Continuar →</button></div>`
      : `<h3>Qual procedimento?</h3><p class="ctxsub">${ROLES[tmp.role] ? ROLES[tmp.role].ic + " " + ROLES[tmp.role].n + " · " : ""}As modalidades, o instrumento da bandeja, o atlas e os cenários se ajustam ao procedimento.</p>
        <div class="ctxgrid ctxgrid4">${Object.entries(PROCS).map(([k, o]) => card(k, o, tmp.proc === k, "data-p")).join("")}</div>
        ${tmp.proc && PROCS[tmp.proc].note ? `<p class="ctxnote">${PROCS[tmp.proc].note}</p>` : ""}
        <div class="ctxfoot"><button class="ctxlink" data-back>← Voltar</button><span class="sp"></span><button class="ctxgo" data-enter ${tmp.proc ? "" : "disabled"}>Entrar</button></div>`}
      <p class="ctxfine">O contexto muda só o que aparece na tela; os cálculos são os mesmos. Ferramenta de pesquisa e ensino, não é dispositivo médico.</p></div>`;
    el.hidden = false;
    $$("[data-r]", el).forEach(b => b.onclick = () => { tmp.role = b.dataset.r; picker(1); });
    $$("[data-r]", el).forEach(b => b.ondblclick = () => { tmp.role = b.dataset.r; picker(2); });
    $$("[data-p]", el).forEach(b => b.onclick = () => { tmp.proc = b.dataset.p; picker(2); });
    $$("[data-p]", el).forEach(b => b.ondblclick = () => { tmp.proc = b.dataset.p; done(); });
    const nx = $("[data-next]", el); if (nx) nx.onclick = () => picker(2);
    const bk = $("[data-back]", el); if (bk) bk.onclick = () => picker(1);
    const sk = $("[data-skip]", el); if (sk) sk.onclick = () => { close(); enter({ role: "all", proc: "all", full: true }, { silent: true }); };
    const en = $("[data-enter]", el); if (en) en.onclick = done;
    el.onkeydown = e => { if (e.key === "Escape" && P) close(); };
    setTimeout(() => { const f = $(".ctxc.on", el) || $(".ctxc", el); if (f) f.focus(); }, 30);
    function done() { const t = picker.tmp; close(); enter({ role: t.role || "all", proc: t.proc || "all", full: false }); }
    function close() { el.hidden = true; picker.tmp = null; }
  }

  // ---------------------------------------------------------------- painel "Seu contexto"
  function go(k) {
    const [id, arg] = k.split(":"), Ap = A();
    if (id === "book" && g.AxonBook) return g.AxonBook.open(arg);
    if (id === "variation" && g.AxonAnalysis) return g.AxonAnalysis.open("variation", arg);
    if (id === "atlas" && g.AxonAtlas) return g.AxonAtlas.open(arg);
    if (id === "tray") { if (arg && g.AxonUI11) g.AxonUI11.TRAY.sel = arg; return Ap.openApp("tray"); }
    if (id === "scen" && g.AxonAnalysis) return g.AxonAnalysis.open("variation", "sc", arg);
    Ap.openApp(id);
  }
  function render(b) {
    if (!b) return; const R = role(), Pr = proc(), full = !P || P.full;
    const acts = [];
    if (Pr) {
      if (Pr.tray) acts.push([`tray:${Pr.tray}`, "🧰", "Instrumento na bandeja"]);
      if (Pr.atlas) acts.push([`atlas:${Pr.atlas}`, Pr.atlas === "ear" ? "👂" : "📍", Pr.atlas === "ear" ? "Atlas: pontos auriculares" : "Atlas: mapa de pontos"]);
      if (Pr.sc) acts.push([`scen:${Pr.sc}`, "📈", "Cenário terapêutico (recrutamento e desfecho)"]);
      if (Pr.book) acts.push([`book:${Pr.book}`, "📖", "Capítulo do livro"]);
    }
    if (R) R.quick.forEach(([k, n]) => acts.push([k, "›", n]));
    const mods = Pr && Pr.mods ? Pr.mods.map(id => (A().MODS.find(m => m.id === id) || {}).name || id) : null;
    b.innerHTML = `<div class="ctxpanel"><div class="ctxhead"><div><b>${R ? R.ic + " " + R.n : "Interface completa"}</b><span>${Pr ? Pr.ic + " " + Pr.n : "todas as técnicas"}</span></div><button class="ctxgo sm" data-change>Trocar</button></div>
      ${R ? `<p class="ctxsub">${R.d}</p>` : ""}
      ${mods ? `<p class="ctxsub"><b>Modalidades:</b> ${mods.join(" · ")}</p>` : ""}
      ${Pr && Pr.note ? `<p class="ctxnote">${Pr.note}</p>` : ""}
      <div class="ctxacts">${acts.map(([k, ic, n]) => `<button data-go="${k}"><i>${ic}</i>${n}</button>`).join("")}</div>
      <label class="ctxfull"><input type="checkbox" data-full ${full ? "checked" : ""}> Mostrar a interface completa (todas as funções e modalidades)</label></div>`;
    $("[data-change]", b).onclick = () => picker(1);
    $$("[data-go]", b).forEach(x => x.onclick = () => go(x.dataset.go));
    $("[data-full]", b).onchange = e => { P = Object.assign({ role: "all", proc: "all" }, P, { full: e.target.checked }); save(); apply(); render(b); };
  }

  // ---------------------------------------------------------------- montagem
  function chip() {
    if ($("#ctxChip")) return; const sim = $("#simBtn"); if (!sim) return;
    const c = document.createElement("button"); c.id = "ctxChip"; c.className = "pill ctxchip"; c.title = "Seu contexto: profissão e procedimento. Clique para trocar.";
    c.innerHTML = `<span>${label()}</span> ▾`; c.onclick = () => picker(1); sim.after(c);
  }
  function boot() {
    const Ap = A(); if (!Ap) return;
    Ap.registerApp("ctx", { title: "ctx", w: 420, h: 520, render });
    chip(); apply();
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
    // link com profissão e sem procedimento (ex.: página inicial) abre direto no passo 2
    const first = () => { if (P && P.url && P.askProc) { picker.tmp = { role: P.role !== "all" ? P.role : null, proc: null }; picker(2); } else if (P && P.url) enter(P); else if (!P) picker(1); else if (!P.full) { syncMod(); apply(); } };
    if (g.AxonBoot && g.AxonBoot.booting) document.addEventListener("axon:ready", () => setTimeout(first, 200), { once: true }); else setTimeout(first, 200);
  }
  g.AxonProfile = { ROLES, PROCS, get: () => P && Object.assign({}, P), set: enter, pick: picker, apply };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 0)); else setTimeout(boot, 0);
})(window);
