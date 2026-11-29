/* axon · poc.js — estudo de demonstração de conceito do modelo preditivo (uso didático introdutório).
 * Cartão autônomo: o código mínimo abaixo (função minimal) é o que roda; o cartão mostra o texto da
 * própria função (Function.toString), linha por linha, e anima o cálculo de cada linha.
 * Reproduz o núcleo do simulador (model.js): 5,61 / 0,30 / 0,21 mA para 1 / 9 / 16 µm a 1 mm; Aδ/Aβ = 3,21.
 * Ferramenta de pesquisa e ensino — não é dispositivo médico. */
(function (g) {
  "use strict";
  /* ---------- o código mínimo (não reformatar: as anotações seguem as linhas) ---------- */
  function minimal() {
    // Núcleo mínimo do preditor de limiar (McNeal 1976 + Rattay 1986)
    const rho_i = 110, rho_e = 300;        // Ω·cm: axoplasma e meio externo
    const cm = 2e-6, gl = 30.3e-3;         // F/cm² e S/cm²: membrana do nó
    const ln = 2.5e-4, Vlim = 0.020;       // cm (nó de 2,5 µm) e V (limiar de 20 mV)
    function h(D, r, tp = 100e-6, out) {   // ganho: pico de V (volts) por ampère
      const N = 41, dt = 1e-6;             // 41 nós de Ranvier, passo de 1 µs
      const d = 0.7 * D * 1e-4, L = 100 * D * 1e-4;   // cm: diâmetro interno e internodo
      const A = Math.PI * d * ln, C = cm * A, gL = gl * A;   // nó: área, capacitância, fuga
      const Ga = Math.PI * d * d / (4 * rho_i * L);   // condutância axial entre nós
      const Ve = [], f = new Array(N).fill(0);
      for (let i = 0; i < N; i++) {                   // fonte pontual a r cm, I = 1 A
        const x = (i - (N >> 1)) * L;
        Ve.push(-rho_e / (4 * Math.PI * Math.sqrt(x * x + r * r)));
      }
      for (let i = 1; i < N - 1; i++) f[i] = Ga * (Ve[i - 1] - 2 * Ve[i] + Ve[i + 1]);   // ativação
      let V = new Array(N).fill(0), vmax = 0;
      const steps = Math.floor((tp + 300e-6) / dt + 1e-9);   // pulso + 300 µs de observação
      for (let k = 0; k < steps; k++) {               // Euler explícito
        const on = k * dt < tp, W = V.slice();
        for (let i = 0; i < N; i++) {
          const l = W[Math.max(0, i - 1)], r2 = W[Math.min(N - 1, i + 1)];
          V[i] = W[i] + dt / C * (-gL * W[i] + Ga * (l - 2 * W[i] + r2) + (on ? f[i] : 0));
          if (V[i] > vmax) vmax = V[i];
        }
        if (out) out.push(V[N >> 1]);                 // traço do nó central (para o gráfico)
      }
      h.last = { Ve, f, L };                          // guardado só para os gráficos
      return vmax;
    }
    const Ilim = (D, r) => Vlim / h(D, r);            // regime linear: limiar por divisão (A)
    return { h, Ilim, Vlim, rho_e };
  }
  const K = minimal();
  /* ---------- anotação por linha: [grupo, explicação] na ordem das linhas de minimal() ---------- */
  const GR = ["", "Parâmetros", "Geometria", "Potencial Vₑ", "Função de ativação", "Euler no tempo", "Limiar", "Lei de escala"];
  const ANN = [
    [0, "Declara o núcleo como uma função autocontida: nada aqui depende do resto do simulador."],
    [1, "Referência das equações: cadeia de nós sob campo externo (McNeal, 1976) e função de ativação (Rattay, 1986)."],
    [1, "Resistividades: do axoplasma (ρᵢ = 110 Ω·cm, faixa testada 70–150) e do meio (ρₑ = 300 Ω·cm, premissa). ρₑ escala todos os limiares por igual, então se cancela nas razões entre fibras."],
    [1, "Membrana passiva do nó: capacitância de 2 µF/cm² e condutância de fuga de 30,3 mS/cm². Sem canais de Na⁺/K⁺: é o regime abaixo do limiar."],
    [1, "Comprimento do nó (2,5 µm) e critério de limiar: o nó central precisa subir 20 mV. Esse valor é premissa e muda só a escala absoluta."],
    [5, "h(D, r) devolve o pico de despolarização por ampère. Como o sistema é linear, uma simulação basta para qualquer corrente."],
    [5, "41 nós (o central e 20 de cada lado) e passo de 1 µs. Dobrar os nós ou dividir o passo por 4 muda o limiar em menos de 1 %."],
    [2, "Geometria mielínica: diâmetro interno d = 0,7·D (razão g) e internodo L = 100·D. A fibra de 9 µm tem nós a cada 900 µm; a de 3 µm, a cada 300 µm."],
    [2, "Cada nó é um cilindro curto: área π·d·l, de onde saem a capacitância C e a fuga g do nó."],
    [2, "Acoplamento resistivo entre nós vizinhos pelo axoplasma: Gₐ = π·d²/(4·ρᵢ·L). Cresce com D, porque d² cresce mais rápido que L."],
    [3, "Vetores do potencial extracelular e do termo-fonte (função de ativação) em cada nó."],
    [3, "Percorre os 41 nós para calcular o potencial que cada um recebe."],
    [3, "Posição do nó: múltiplos de L em torno do nó central, que fica sob o eletrodo."],
    [3, "Fonte pontual em meio homogêneo: Vₑ = −ρₑ·I/(4π·R), com R = √(x² + r²). Negativo: eletrodo catódico."],
    [3, "Fim do laço do potencial."],
    [4, "Função de ativação: a segunda diferença Vₑ,ₙ₋₁ − 2Vₑ,ₙ + Vₑ,ₙ₊₁, vezes Gₐ. É a curvatura do campo amostrada nos nós; um campo uniforme daria zero."],
    [5, "Estado inicial: membrana em repouso (V = 0 é o desvio em relação ao repouso) e pico ainda zero."],
    [5, "Número de passos: duração do pulso mais 300 µs para registrar o pico depois que o pulso desliga."],
    [5, "Laço no tempo: Euler explícito, V(t + Δt) = V + Δt·dV/dt. Estável porque Δt fica cerca de 7× abaixo de C/(g + 4Gₐ)."],
    [5, "on: o pulso está ligado? W guarda o passo anterior inteiro, para todos os nós usarem os mesmos valores."],
    [5, "Atualiza cada nó."],
    [5, "Vizinhos à esquerda e à direita; nas pontas, o próprio nó (borda selada)."],
    [5, "Balanço de correntes do nó: C·dV/dt = −g·V (fuga) + Gₐ·(Vₙ₋₁ − 2Vₙ + Vₙ₊₁) (axial) + fonte (campo externo, só durante o pulso)."],
    [5, "Guarda o maior valor atingido em qualquer nó."],
    [5, "Fim do laço dos nós."],
    [5, "Registra o nó central a cada passo, só para desenhar a curva no tempo."],
    [5, "Fim do laço no tempo."],
    [3, "Guarda Vₑ, f e L da última fibra, só para os gráficos deste cartão."],
    [6, "Devolve o ganho h em V/A."],
    [5, "Fim de h."],
    [6, "Limiar por divisão: I = V_lim / h. A 1 mm: 0,30 mA para 9 µm e 0,95 mA para 3 µm, razão 3,2."],
    [6, "Exporta as funções para o cartão (e para quem quiser reutilizá-las)."],
    [0, "Fim do núcleo mínimo."]
  ];
  const SRC = String(minimal).split("\n").map((s, i, a) => i === a.length - 1 ? s.trim() : i ? s.replace(/^ {4}/, "") : s);
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const hl = s => { const m = s.match(/^(.*?)(\s*\/\/.*)?$/); return esc(m[1]).replace(/\b(const|let|function|return|for|if|new)\b/g, '<b class="k">$1</b>').replace(/\b(\d+(?:\.\d+)?(?:e-?\d+)?)\b/g, '<span class="n">$1</span>') + (m[2] ? `<i class="c">${esc(m[2])}</i>` : ""); };
  const fmt = (v, n) => (isFinite(v) ? v.toFixed(n) : "—").replace(".", ",");

  function css() {
    if (document.getElementById("axp-css")) return;
    const s = document.createElement("style"); s.id = "axp-css";
    s.textContent = `.axp{background:#0c1519;color:#e6f1f2;border:1px solid #23363d;border-radius:16px;padding:14px;font-size:13.5px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.axp *{box-sizing:border-box}.axp h3{margin:0;font-size:16px;color:#e6f1f2;font-family:inherit}.axp .sub{color:#93aab0;font-size:12.5px;margin:2px 0 10px}
.axp .tag{display:inline-block;font-size:10px;font-weight:700;border:1px solid currentColor;border-radius:5px;padding:1px 5px;margin-left:4px}.axp .tag.m{color:#3ee6c5}.axp .tag.p{color:#f2b55a}.axp .tag.l{color:#6cc6ff}
.axp .grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:12px}@media(max-width:860px){.axp .grid{grid-template-columns:1fr}}
.axp .code{background:#071014;border:1px solid #1d2f35;border-radius:10px;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;max-height:420px;overflow:auto;padding:4px 0}
.axp .ln{display:grid;grid-template-columns:26px 1fr;gap:6px;padding:0 8px;cursor:pointer;white-space:pre;border-left:3px solid transparent}.axp .ln:hover{background:rgba(255,255,255,.04)}
.axp .ln.on{background:rgba(62,230,197,.13);border-left-color:#3ee6c5}.axp .ln.grp{background:rgba(62,230,197,.05)}.axp .ln u{color:#5d7378;text-decoration:none;text-align:right;user-select:none}
.axp .k{color:#ff8f80;font-weight:600}.axp .n{color:#8cc8ff}.axp .c{color:#6f8a8f}
.axp .ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:8px 0}.axp label{display:flex;flex-direction:column;font-size:12px;color:#93aab0}.axp label b{color:#f2d27a;font:600 12px ui-monospace,monospace}
.axp input[type=range]{width:100%;accent-color:#3ee6c5}.axp .btns{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
.axp button{background:#132328;color:#e6f1f2;border:1px solid #29434a;border-radius:8px;padding:5px 9px;font:inherit;font-size:12px;cursor:pointer}.axp button:hover{border-color:#3ee6c5}.axp button.on{background:rgba(62,230,197,.16);border-color:#3ee6c5}
.axp canvas{width:100%;height:230px;display:block;background:#071014;border:1px solid #1d2f35;border-radius:10px}
.axp .exp{background:rgba(242,210,122,.07);border:1px solid rgba(242,210,122,.3);border-left:3px solid #f2d27a;border-radius:8px;padding:7px 10px;margin:8px 0;font-size:12.5px}
.axp .res{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin-top:8px}.axp .res div{background:#101e23;border:1px solid #1d2f35;border-radius:8px;padding:6px 8px}
.axp .res small{display:block;color:#93aab0;font-size:11px}.axp .res b{font:700 15px ui-monospace,monospace}.axp .ab{color:#3ee6c5}.axp .ad{color:#ff7a6b}
.axp .fine{color:#7f979c;font-size:11.5px;margin:8px 0 0}.axp a{color:#3ee6c5}`;
    document.head.appendChild(s);
  }

  function mount(host, opt) {
    css(); opt = opt || {};
    const st = { line: 30, view: 7, r: 1.0, I: 0.32, play: 0, t0: 0 };   // view: gráfico escolhido por botão (7 = lei de escala)
    host.classList.add("axp");
    host.innerHTML = `<h3>Prova de conceito: do campo ao limiar em ${SRC.length - 2} linhas</h3>
      <div class="sub">Estudo de demonstração do modelo preditivo, para uso didático introdutório. O código à esquerda é o que roda neste cartão; clique numa linha para ver o papel dela e o cálculo correspondente. <span class="tag m">RESULTADO DE MODELO</span><span class="tag p">PREMISSA: membrana passiva</span></div>
      <div class="grid"><div><div class="code" role="listbox" aria-label="Código mínimo, linha por linha">${SRC.map((s, i) => `<div class="ln" data-i="${i}" role="option"><u>${i + 1}</u><span>${hl(s)}</span></div>`).join("")}</div>
        <div class="btns"><button data-a="prev">⏮ Linha anterior</button><button data-a="next">Próxima linha ⏭</button>${GR.slice(1).map((n, k) => `<button data-g="${k + 1}">${k + 1} · ${n}</button>`).join("")}<button data-a="copy">⧉ Copiar código</button></div></div>
        <div><div class="ctl"><label>Distância eletrodo–fibra <b data-o="r"></b><input type="range" data-k="r" min="0.3" max="1.5" step="0.05" value="1"></label><label>Corrente catódica <b data-o="I"></b><input type="range" data-k="I" min="0.05" max="2" step="0.01" value="0.32"></label></div>
        <canvas aria-label="Cálculo da linha selecionada"></canvas><div class="exp" aria-live="polite"></div><div class="res"></div>
        ${opt.link ? `<p class="fine">Este cartão usa o mesmo núcleo do simulador, em versão condensada. ${opt.link}</p>` : ""}</div></div>
      <p class="fine">Ferramenta de pesquisa e ensino: não é dispositivo médico e não calcula parâmetros de estimulação em pessoas. Só razões e tendências são interpretáveis; correntes absolutas são ordens de grandeza (verificado, não validado).</p>`;
    const cv = host.querySelector("canvas"), exp = host.querySelector(".exp"), res = host.querySelector(".res");
    const grpOf = i => (ANN[i] || [0])[0];
    const go = (i, view) => { st.line = i; st.view = view || null; st.t0 = performance.now(); paint(); };
    host.querySelectorAll(".ln").forEach(el => el.onclick = () => go(+el.dataset.i));
    // a lei de escala não é uma linha: resulta de chamar Ilim em 16 diâmetros (linha do Ilim em destaque)
    host.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const k = +b.dataset.g, i = k === 7 ? ANN.findIndex(a => a[0] === 6 && /Limiar por divisão/.test(a[1])) : ANN.findIndex(a => a[0] === k); if (i >= 0) go(i, k); });
    host.querySelector("[data-a=prev]").onclick = () => go(Math.max(0, st.line - 1));
    host.querySelector("[data-a=next]").onclick = () => go(Math.min(SRC.length - 1, st.line + 1));
    host.querySelector("[data-a=copy]").onclick = e => { try { navigator.clipboard.writeText(SRC.join("\n")); e.target.textContent = "✓ Copiado"; } catch (er) {} };
    host.querySelectorAll("input[type=range]").forEach(inp => inp.oninput = () => { st[inp.dataset.k] = +inp.value; calc(); paint(); });
    let R = null;
    function calc() {
      const r = st.r / 10, trA = [], trD = [];
      const hA = K.h(9, r, 100e-6, trA), lastA = K.h.last, hD = K.h(3, r, 100e-6, trD), lastD = K.h.last;
      const Ds = Array.from({ length: 16 }, (_, i) => i + 1), th = Ds.map(D => K.Ilim(D, r) * 1e3);
      const lx = Ds.map(Math.log), ly = th.map(Math.log), mx = lx.reduce((a, b) => a + b) / lx.length, my = ly.reduce((a, b) => a + b) / ly.length;
      let sxy = 0, sxx = 0; lx.forEach((x, i) => { sxy += (x - mx) * (ly[i] - my); sxx += (x - mx) ** 2; });
      const alpha = -sxy / sxx, IA = K.Vlim / hA * 1e3, ID = K.Vlim / hD * 1e3;
      let par = null; try { if (g.AxonModel) { const ref = g.AxonModel.Ith(9, r) * 1e3; par = Math.abs(ref - IA) / ref * 100; } } catch (e) {}
      R = { r, hA, hD, IA, ID, ratio: ID / IA, alpha, Ds, th, trA, trD, lastA, lastD, vA: hA * st.I * 1e-3 * 1e3, vD: hD * st.I * 1e-3 * 1e3, par };
      host.querySelector("[data-o=r]").textContent = fmt(st.r, 2) + " mm"; host.querySelector("[data-o=I]").textContent = fmt(st.I, 2) + " mA";
      res.innerHTML = `<div><small>Limiar Aβ (9 µm)</small><b class="ab">${fmt(IA, 3)} mA</b></div><div><small>Limiar Aδ (3 µm)</small><b class="ad">${fmt(ID, 3)} mA</b></div><div><small>Razão Aδ/Aβ</small><b>${fmt(R.ratio, 2)}×</b></div><div><small>Expoente α (I ∝ D<sup>−α</sup>)</small><b>${fmt(alpha, 2)}</b></div>${par != null ? `<div><small>Conferência com o simulador</small><b>${par < 1e-6 ? "idêntico" : fmt(par, 4) + " %"}</b></div>` : ""}`;
    }
    function paint() {
      host.querySelectorAll(".ln").forEach(el => { const i = +el.dataset.i; el.classList.toggle("on", i === st.line); el.classList.toggle("grp", i !== st.line && grpOf(i) && grpOf(i) === grpOf(st.line)); });
      const on = host.querySelector(".ln.on"), box = host.querySelector(".code"); if (on && box) { const top = on.offsetTop - box.offsetTop; if (top < box.scrollTop || top > box.scrollTop + box.clientHeight - 24) box.scrollTop = top - 60; }
      const vw = st.view || grpOf(st.line) || 7;
      host.querySelectorAll("[data-g]").forEach(b => b.classList.toggle("on", +b.dataset.g === vw));
      const a = ANN[st.line] || [0, ""];
      exp.innerHTML = vw === 7 ? `<b>Lei de escala:</b> chamando Ilim (linha ${st.line + 1}) para fibras de 1 a 16 µm e ajustando uma reta em escala log-log, o limiar cai como D<sup>−α</sup>. A 1 mm, α = 1,13 e Aδ/Aβ = 3,2: a fibra fina precisa de mais corrente, e por isso o tato acende antes da dor.`
        : `<b>Linha ${st.line + 1}${a[0] ? ` · ${GR[a[0]]}` : ""}:</b> ${esc(a[1])}`;
      draw(vw); st.play = st.play || requestAnimationFrame(loop);
    }
    const viewNow = () => st.view || grpOf(st.line) || 7;
    function loop() { st.play = 0; if (viewNow() === 5 && performance.now() - st.t0 < 2200) { draw(5); st.play = requestAnimationFrame(loop); } }
    function draw(k) {
      const dpr = g.devicePixelRatio || 1, W = cv.clientWidth || 480, H = cv.clientHeight || 230; cv.width = W * dpr; cv.height = H * dpr;
      const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      const CA = "#3ee6c5", CD = "#ff7a6b", GD = "#f2d27a", MU = "#7f979c"; c.font = "11px ui-monospace,monospace"; c.lineWidth = 2;
      const txt = (s, x, y, col, al) => { c.fillStyle = col || MU; c.textAlign = al || "left"; c.fillText(s, x, y); };
      if (k === 1 || k === 2) {           // fibras em escala: nós e internodos
        const span = 6000, sx = (W - 40) / span, cx = W / 2;
        [[9, CA, 70, "Aβ · 9 µm · L = 900 µm"], [3, CD, 160, "Aδ · 3 µm · L = 300 µm"]].forEach(([D, col, y, lab]) => {
          const L = 100 * D; c.fillStyle = "rgba(255,255,255,.07)"; c.fillRect(20, y - D * 1.4, W - 40, D * 2.8);
          for (let i = -12; i <= 12; i++) { const x = cx + i * L * sx; if (x < 20 || x > W - 20) continue; c.fillStyle = Math.abs(i) <= 1 ? GD : col; c.beginPath(); c.arc(x, y, Math.abs(i) <= 1 ? 4.5 : 3, 0, 7); c.fill(); }
          txt(lab, 20, y - 18, col); c.strokeStyle = GD; c.lineWidth = 1; c.beginPath(); c.moveTo(cx, y + 14); c.lineTo(cx + L * sx, y + 14); c.stroke(); txt("L", cx + L * sx / 2, y + 26, GD, "center");
        });
        txt("eletrodo", W / 2, 22, GD, "center"); c.fillStyle = GD; c.beginPath(); c.arc(W / 2, 32, 5, 0, 7); c.fill();
        txt(`escala: ${W - 40 > 0 ? "6 mm" : ""} na largura · d = 0,7·D · nó de 2,5 µm`, 20, H - 10);
      } else if (k === 3 || k === 4) {    // potencial e função de ativação nos nós
        const xs = 6, toX = x => W / 2 + x / xs * (W / 2 - 24), I = st.I * 1e-3;
        const Ve = x => K.rho_e * I / (4 * Math.PI * Math.sqrt(x * x + R.r * R.r)) * 1e3; // |Ve| em mV (x em cm)
        const top = 24, bot = k === 3 ? H - 30 : H * .52, vmax = Ve(0);
        c.strokeStyle = GD; c.beginPath(); for (let px = 0; px <= W - 48; px += 2) { const x = (px / (W - 48) * 2 - 1) * xs / 10, y = bot - Ve(x) / vmax * (bot - top); px ? c.lineTo(24 + px, y) : c.moveTo(24 + px, y); } c.stroke();
        txt(`|Vₑ(x)| no eixo da fibra · pico ${fmt(vmax, 0)} mV a ${fmt(st.r, 2)} mm`, 24, 14, GD);
        // Aδ (nós a cada 300 µm) em pontos cheios; Aβ (a cada 900 µm) em anéis por cima: a fibra grossa amostra a curva com passo 3× maior
        [[R.lastD, CD, 0], [R.lastA, CA, 1]].forEach(([q, col, ring]) => { for (let i = 0; i < 41; i++) { const x = (i - 20) * q.L; if (Math.abs(x * 10) > xs) continue; const v = Math.abs(q.Ve[i]) * I * 1e3, X = toX(x * 10), Y = bot - v / vmax * (bot - top); c.beginPath(); c.arc(X, Y, ring ? 6 : 2.6, 0, 7); if (ring) { c.strokeStyle = col; c.lineWidth = 2; c.stroke(); } else { c.fillStyle = col; c.fill(); } } });
        txt("○ nós Aβ (900 µm)", W - 24, 14, CA, "right"); txt("● nós Aδ (300 µm)", W - 24, 28, CD, "right");
        if (k === 4) {                     // Δ²Ve nos 7 nós centrais (mV), as duas fibras
          const by = H - 22, bh = H * .3, d2 = q => q.Ve.map((v, i) => i && i < 40 ? (q.Ve[i - 1] - 2 * v + q.Ve[i + 1]) * I * 1e3 : 0);
          const a = d2(R.lastA), d = d2(R.lastD), m = Math.max(...a.map(Math.abs), 1e-9);
          for (let j = -3; j <= 3; j++) [[a, CA, -7], [d, CD, 7]].forEach(([arr, col, off]) => { const v = arr[20 + j], x = W / 2 + j * 44 + off, hh = v / m * bh; c.fillStyle = col; c.fillRect(x - 6, hh > 0 ? by - hh : by, 12, Math.abs(hh)); });
          c.strokeStyle = MU; c.lineWidth = 1; c.beginPath(); c.moveTo(24, by); c.lineTo(W - 24, by); c.stroke();
          txt(`Δ²Vₑ por nó (−3 a +3): Aβ ${fmt(a[20], 1)} mV · Aδ ${fmt(d[20], 1)} mV no nó central`, 24, by + 16);
        }
      } else if (k === 5) {               // Euler: V(t) no nó central na corrente escolhida
        const n = R.trA.length, frac = Math.min(1, (performance.now() - st.t0) / 2000), m = Math.max(R.vA, 26), I = st.I * 1e-3;
        const toX = t => 34 + t / n * (W - 50), toY = v => H - 24 - v / m * (H - 44), up = Math.max(2, Math.floor(frac * n));
        c.strokeStyle = GD; c.setLineDash([5, 4]); c.lineWidth = 1.2; c.beginPath(); c.moveTo(34, toY(20)); c.lineTo(W - 16, toY(20)); c.stroke(); c.setLineDash([]); txt("limiar 20 mV", W - 18, toY(20) - 4, GD, "right");
        c.fillStyle = "rgba(242,210,122,.08)"; c.fillRect(toX(0), 18, toX(100) - toX(0), H - 42); txt("pulso 100 µs", toX(50), 30, GD, "center");
        [[R.trA, CA, "Aβ"], [R.trD, CD, "Aδ"]].forEach(([tr, col, lab]) => { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); for (let t = 0; t < up; t++) { const v = tr[t] * I * 1e3; t ? c.lineTo(toX(t), toY(v)) : c.moveTo(toX(t), toY(v)); } c.stroke(); txt(lab, toX(up) + 4, toY(tr[up - 1] * I * 1e3), col); });
        txt(`tempo 0 → ${n} µs (Δt = 1 µs) · corrente ${fmt(st.I, 2)} mA`, 34, H - 6);
      } else if (k === 6) {               // limiar: pico atingido × 20 mV
        const m = Math.max(30, R.vA * 1.1, R.vD * 1.1), toX = v => 120 + Math.min(m, v) / m * (W - 170);
        c.strokeStyle = GD; c.setLineDash([5, 4]); c.lineWidth = 1.4; c.beginPath(); c.moveTo(toX(20), 20); c.lineTo(toX(20), H - 30); c.stroke(); c.setLineDash([]); txt("20 mV", toX(20), 16, GD, "center");
        [[R.vA, CA, "Aβ (9 µm)", R.IA, 60], [R.vD, CD, "Aδ (3 µm)", R.ID, 120]].forEach(([v, col, lab, Ith, y]) => { c.fillStyle = col; c.fillRect(120, y, Math.max(3, toX(v) - 120), 26); txt(lab, 12, y + 17, col); txt(`${fmt(v, 1)} mV${v >= 20 ? " · dispara" : ""}`, toX(v) + 6, y + 17, v >= 20 ? "#e6f1f2" : MU); txt(`limiar ${fmt(Ith, 3)} mA`, 120, y + 40, MU); });
        txt(`pico do nó central com ${fmt(st.I, 2)} mA · I_lim = 20 mV / h`, 12, H - 8);
      } else {                            // lei de escala log-log
        const xl = Math.log(1), xh = Math.log(16), yl = Math.log(Math.min(...R.th) * .7), yh = Math.log(Math.max(...R.th) * 1.4);
        const toX = D => 44 + (Math.log(D) - xl) / (xh - xl) * (W - 64), toY = I => H - 26 - (Math.log(I) - yl) / (yh - yl) * (H - 46);
        c.strokeStyle = "#29434a"; c.lineWidth = 1; [1, 2, 4, 8, 16].forEach(D => { c.beginPath(); c.moveTo(toX(D), 16); c.lineTo(toX(D), H - 26); c.stroke(); txt(D + " µm", toX(D), H - 10, MU, "center"); });
        c.strokeStyle = GD; c.lineWidth = 2; c.beginPath(); R.Ds.forEach((D, i) => i ? c.lineTo(toX(D), toY(R.th[i])) : c.moveTo(toX(D), toY(R.th[i]))); c.stroke();
        [[9, R.IA, CA, "Aβ"], [3, R.ID, CD, "Aδ"]].forEach(([D, I, col, lab]) => { c.fillStyle = col; c.beginPath(); c.arc(toX(D), toY(I), 5, 0, 7); c.fill(); txt(`${lab} ${fmt(I, 2)} mA`, toX(D) + 8, toY(I) - 6, col); });
        txt(`limiar × diâmetro (log-log) a ${fmt(st.r, 2)} mm · I ∝ D^−${fmt(R.alpha, 2)} · Aδ/Aβ = ${fmt(R.ratio, 2)}×`, 44, 12, GD);
      }
    }
    calc(); paint();
    if (g.ResizeObserver) new ResizeObserver(() => draw(viewNow())).observe(cv);
    return host;
  }
  g.AxonPoC = { minimal: K, source: SRC, notes: ANN, mount };
  const auto = () => document.querySelectorAll("[data-axon-poc]").forEach(el => { if (el.dataset.axpDone) return; el.dataset.axpDone = "1"; mount(el, { link: el.dataset.axonPoc ? `<a href="${el.dataset.axonPoc}">Abrir o simulador completo →</a>` : "" }); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();
})(window);
