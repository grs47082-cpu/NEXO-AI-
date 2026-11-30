(() => {
  "use strict";
  const G = window.GUIA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("sqc:" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("sqc:" + k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }
  };
  document.documentElement.classList.add("js");

  /* ---------- Tema ---------- */
  const savedTheme = store.get("tema", null);
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $("#themeBtn").addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("tema", next);
  });

  /* ---------- Menu mobile ---------- */
  const navLinks = $("#navLinks"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }));

  /* ---------- Scroll: progresso, nav, topo, seção ativa ---------- */
  const prog = $("#progress"), nav = $("#nav"), toTop = $("#toTop");
  const sections = $$("main section[id]");
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    prog.style.width = (p * 100).toFixed(2) + "%";
    nav.classList.toggle("scrolled", h.scrollTop > 10);
    toTop.classList.toggle("show", h.scrollTop > 900);
    let cur = "";
    for (const s of sections) if (s.getBoundingClientRect().top < 120) cur = s.id;
    $$("a", navLinks).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Revelar ao rolar + contadores ---------- */
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const observe = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));

  const countIO = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countIO.observe(el));

  /* ---------- Riscos e hábitos ---------- */
  $("#riskGrid").innerHTML = G.riscos.map((r) => `
    <button class="risk ${r.cor} reveal" aria-pressed="false">
      <div class="risk-in">
        <div class="risk-f"><div class="ic">${r.icone}</div><h3>${esc(r.titulo)}</h3><small>Toque para entender ↻</small></div>
        <div class="risk-b">${esc(r.texto)}</div>
      </div>
    </button>`).join("");
  $$(".risk").forEach((b) => b.addEventListener("click", () => {
    const on = b.classList.toggle("flip");
    b.setAttribute("aria-pressed", on);
  }));
  $("#habitGrid").innerHTML = G.habitos.map((h) => `
    <div class="habit"><span>${h.icone}</span><b>${esc(h.titulo)}</b><small>${esc(h.texto)}</small></div>`).join("");

  /* ---------- Receitas ---------- */
  const grid = $("#recipeGrid");
  const tipoLabel = { bebida: "Bebida", prato: "Prato", lanche: "Lanche", forno: "Forno" };
  grid.innerHTML = G.receitas.map((r, i) => `
    <button class="rcard reveal" data-id="${r.id}" data-tipo="${r.tipo}" aria-label="Abrir receita: ${esc(r.nome)}">
      <span class="n">${String(i + 1).padStart(2, "0")}</span>
      <span class="glare" aria-hidden="true"></span>
      <div class="im"><img src="${r.img}" alt="${esc(r.nome)}" loading="lazy"></div>
      <img class="face" src="${r.foto}" alt="" loading="lazy">
      <div class="bd">
        <h3>${esc(r.nome)}</h3>
        <p>${esc(r.sub)}</p>
        <div class="who"><span>com ${esc(r.quem)}</span><em>${tipoLabel[r.tipo]} →</em></div>
      </div>
    </button>`).join("");

  let filtro = "todas";
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const applyFilter = () => {
    const q = norm($("#busca").value.trim());
    let shown = 0;
    $$(".rcard", grid).forEach((c) => {
      const r = G.receitas.find((x) => x.id === c.dataset.id);
      const hay = norm([r.nome, r.sub, ...r.ingredientes].join(" "));
      const ok = (filtro === "todas" || r.tipo === filtro) && (!q || hay.includes(q));
      c.hidden = !ok; if (ok) shown++;
    });
    $("#emptyMsg").hidden = shown > 0;
  };
  $$(".chip").forEach((ch) => ch.addEventListener("click", () => {
    $$(".chip").forEach((c) => c.classList.toggle("on", c === ch));
    filtro = ch.dataset.f; applyFilter();
  }));
  $("#busca").addEventListener("input", applyFilter);

  const modal = $("#recipeModal"), inner = $("#modalInner");
  let curRecipe = null, cookStep = 0;

  function renderRecipe(r, tab = "preparo") {
    const idx = G.receitas.indexOf(r);
    const checked = store.get("ing:" + r.id, []);
    inner.innerHTML = `
      <div class="m-hero">
        <img src="${r.img}" alt="">
        <button class="m-close" data-close aria-label="Fechar">✕</button>
        <div class="t"><h2 id="mTitle">${esc(r.nome)}</h2><p>${esc(r.sub)}</p></div>
      </div>
      <div class="m-body">
        <div class="speech"><div class="av pic"><img src="${r.foto}" alt="${esc(r.quem)}"></div><p><b>Oi! Eu sou ${esc(r.quem)}.</b> ${esc(r.fala)}</p></div>
        <div class="selos">${r.selos.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="tabs" role="tablist">
          <button class="tab ${tab === "preparo" ? "on" : ""}" data-tab="preparo" role="tab" aria-selected="${tab === "preparo"}">🧺 Ingredientes e preparo</button>
          <button class="tab ${tab === "saude" ? "on" : ""}" data-tab="saude" role="tab" aria-selected="${tab === "saude"}">❤️ Como ajuda na HAS e no diabetes</button>
          <button class="tab ${tab === "cozinha" ? "on" : ""}" data-tab="cozinha" role="tab" aria-selected="${tab === "cozinha"}">👩‍🍳 Modo cozinha</button>
        </div>
        <div id="tabBody">${tabBody(r, tab, checked)}</div>
        <div class="dica"><span>♻️</span><div><b>Dica de reaproveitamento</b><p>${esc(r.dica)}</p></div></div>
        <div class="m-foot">
          <button data-go="${idx - 1}" ${idx === 0 ? "disabled" : ""}>← Anterior</button>
          <button class="page-link" data-page="${r.pagina}" style="border:0;background:none">📖 Ver página ${r.pagina} do guia</button>
          <button data-go="${idx + 1}" ${idx === G.receitas.length - 1 ? "disabled" : ""}>Próxima →</button>
        </div>
      </div>`;
  }

  function tabBody(r, tab, checked) {
    if (tab === "saude") {
      const dl = (arr) => `<dl>${arr.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>`;
      return `<div class="health">
        <div class="hbox has"><h3>💓 Hipertensão (HAS)</h3>${dl(r.has)}</div>
        <div class="hbox dia"><h3>🩸 Diabetes</h3>${dl(r.diabetes)}</div>
      </div>`;
    }
    if (tab === "cozinha") {
      const [t, d] = r.passos[cookStep];
      return `<div class="cook">
        <div class="dots">${r.passos.map((_, i) => `<i class="${i === cookStep ? "on" : ""}"></i>`).join("")}</div>
        <div class="num">Passo ${cookStep + 1} de ${r.passos.length}</div>
        <h3>${esc(t)}</h3><p>${esc(d)}</p>
        <div class="cook-nav">
          <button class="btn btn-ghost" data-cook="-1" ${cookStep === 0 ? "disabled" : ""}>← Voltar</button>
          <button class="btn btn-primary" data-cook="1">${cookStep === r.passos.length - 1 ? "Pronto! 🎉" : "Próximo passo →"}</button>
        </div>
      </div>`;
    }
    return `<div class="cols">
      <div class="ing"><h3>Ingredientes</h3><ul>${r.ingredientes.map((x, i) => `
        <li><label><input type="checkbox" data-ing="${i}" ${checked.includes(i) ? "checked" : ""}><span>${esc(x)}</span></label></li>`).join("")}
      </ul></div>
      <div class="steps"><h3>Modo de preparo</h3><ol>${r.passos.map(([t, d]) => `<li><b>${esc(t)}</b>${esc(d)}</li>`).join("")}</ol>
        <button class="btn btn-primary cook-btn" data-tab="cozinha">👩‍🍳 Cozinhar passo a passo</button>
      </div>
    </div>`;
  }

  function openRecipe(id) {
    curRecipe = G.receitas.find((r) => r.id === id);
    cookStep = 0;
    renderRecipe(curRecipe);
    if (!modal.open) modal.showModal();
    inner.parentElement.scrollTop = 0;
    history.replaceState(null, "", "#receita-" + id);
  }
  grid.addEventListener("click", (e) => { const c = e.target.closest(".rcard"); if (c) openRecipe(c.dataset.id); });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-close]")) return modal.close();
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      if (tabBtn.dataset.tab === "cozinha") cookStep = 0;
      renderRecipe(curRecipe, tabBtn.dataset.tab);
      return;
    }
    const go = e.target.closest("[data-go]");
    if (go && !go.disabled) return openRecipe(G.receitas[+go.dataset.go].id);
    const ck = e.target.closest("[data-cook]");
    if (ck) {
      const n = cookStep + +ck.dataset.cook;
      if (n >= curRecipe.passos.length) { confetti(); cookStep = 0; renderRecipe(curRecipe, "preparo"); return; }
      cookStep = Math.max(0, n);
      $("#tabBody").innerHTML = tabBody(curRecipe, "cozinha");
      return;
    }
    const pg = e.target.closest("[data-page]");
    if (pg) { modal.close(); openPage(+pg.dataset.page - 1); }
  });
  modal.addEventListener("change", (e) => {
    if (!e.target.matches("[data-ing]")) return;
    const ids = $$("[data-ing]", modal).filter((i) => i.checked).map((i) => +i.dataset.ing);
    store.set("ing:" + curRecipe.id, ids);
  });
  modal.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));

  /* ---------- Confete ---------- */
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999";
    c.width = innerWidth; c.height = innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const cols = ["#34a853", "#f28c28", "#2b8fd6", "#d6334a", "#ffc35a"];
    const ps = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2, y: innerHeight / 2, vx: (Math.random() - .5) * 16, vy: Math.random() * -16 - 4,
      r: Math.random() * 6 + 4, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6
    }));
    let f = 0;
    (function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += .45; p.a += .2;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
      if (++f < 150) requestAnimationFrame(draw); else c.remove();
    })();
  }

  /* ---------- Movimento ---------- */
  $("#omsGrid").innerHTML = G.oms.map((o) => `<div class="oms reveal"><b>${esc(o.destaque)}</b><p>${esc(o.texto)}</p></div>`).join("");
  $("#antesList").innerHTML = G.antes.map((a) => `<li>${esc(a)}</li>`).join("");

  const done = store.get("treino", {});
  const totalEx = G.semana.reduce((n, d) => n + d.ex.length, 0);
  let curDay = Math.min(4, Math.max(0, new Date().getDay() - 1));
  const dayTabs = $("#dayTabs"), dayPanel = $("#dayPanel");

  function renderTabs() {
    dayTabs.innerHTML = G.semana.map((d, i) => {
      const n = (done[i] || []).length, full = n === d.ex.length;
      return `<button class="day ${i === curDay ? "on" : ""}" role="tab" aria-selected="${i === curDay}" data-day="${i}">
        ${full ? '<span class="ok">✔</span>' : ""}<b>${d.dia}</b><small>${n}/${d.ex.length} feitos</small></button>`;
    }).join("");
    const all = Object.values(done).reduce((n, a) => n + a.length, 0);
    const pct = Math.round((all / totalEx) * 100);
    $("#weekBar").style.width = pct + "%";
    $("#weekPct").textContent = pct + "%";
  }

  function renderDay() {
    const d = G.semana[curDay], mine = done[curDay] || [];
    dayPanel.innerHTML = `
      <div class="dp-head">
        <div><p class="eyebrow">${d.dia}-feira</p><h3>${esc(d.titulo)}</h3></div>
        <div class="dp-meta"><span>⏱️ ${esc(d.tempo)}</span><span>🎯 ${esc(d.objetivo)}</span></div>
      </div>
      ${d.circuito ? timerHTML() : ""}
      <div class="ex-grid">${d.ex.map(([t, dose, txt], i) => `
        <label class="ex ${mine.includes(i) ? "done" : ""}">
          <input type="checkbox" data-ex="${i}" ${mine.includes(i) ? "checked" : ""}>
          <span class="ck">${mine.includes(i) ? "✓" : i + 1}</span>
          <span><b>${esc(t)}</b><span class="dose">${esc(dose)}</span><p>${esc(txt)}</p></span>
        </label>`).join("")}
      </div>
      ${d.intervalo ? `<p class="intervalo">⏸️ Intervalo: ${esc(d.intervalo)}</p>` : ""}
      ${d.depois ? `<ul class="depois">${d.depois.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <p class="dp-frase">💚 ${esc(d.frase)}</p>
      <p class="muted" style="margin:12px 0 0;font-size:.9rem">📖 Página ${d.pagina} do guia · <a href="#" data-page="${d.pagina}">ver ilustração</a></p>`;
    if (d.circuito) bindTimer(d);
  }
  dayTabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-day]"); if (!b) return;
    stopTimer(); curDay = +b.dataset.day; renderTabs(); renderDay();
  });
  dayPanel.addEventListener("change", (e) => {
    if (!e.target.matches("[data-ex]")) return;
    const i = +e.target.dataset.ex, arr = new Set(done[curDay] || []);
    e.target.checked ? arr.add(i) : arr.delete(i);
    done[curDay] = [...arr]; store.set("treino", done);
    const lab = e.target.closest(".ex");
    lab.classList.toggle("done", e.target.checked);
    $(".ck", lab).textContent = e.target.checked ? "✓" : i + 1;
    if (done[curDay].length === G.semana[curDay].ex.length) confetti();
    renderTabs();
  });
  dayPanel.addEventListener("click", (e) => {
    const a = e.target.closest("[data-page]"); if (!a) return;
    e.preventDefault(); openPage(+a.dataset.page - 1);
  });

  /* ---------- Cronômetro do circuito (sexta) ---------- */
  const R = 66, CIRC = 2 * Math.PI * R;
  let tState = null;
  function timerHTML() {
    return `<div class="timer" id="timer">
      <div class="ring" id="ring"><svg width="150" height="150" viewBox="0 0 150 150">
        <circle class="bg" cx="75" cy="75" r="${R}"/><circle class="fg" id="ringFg" cx="75" cy="75" r="${R}" stroke-dasharray="${CIRC}" stroke-dashoffset="0"/></svg>
        <div class="sec" id="tSec">30</div></div>
      <div class="t-info">
        <small id="tPhase">Cronômetro do circuito</small>
        <h4 id="tName">30 s de exercício · 30 s de descanso</h4>
        <p id="tHint">Aperte “Começar” e siga o ritmo. Um som avisa cada troca.</p>
        <div class="t-btns"><button id="tStart">▶ Começar</button><button class="sec2" id="tReset">↺ Reiniciar</button></div>
      </div></div>`;
  }
  let actx = null;
  const beep = (f = 880, d = .15) => {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = f; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(.2, actx.currentTime); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + d);
      o.start(); o.stop(actx.currentTime + d);
    } catch { /* sem áudio */ }
  };
  function bindTimer(d) {
    tState = { d, i: 0, rest: false, left: 30, run: false, id: null };
    $("#tStart").addEventListener("click", () => {
      if (!tState.run) { if (tState.i >= d.ex.length) resetTimer(); tState.run = true; tState.id = setInterval(tick, 1000); paint(); beep(); }
      else { tState.run = false; clearInterval(tState.id); paint(); }
    });
    $("#tReset").addEventListener("click", () => { stopTimer(); resetTimer(); paint(); });
  }
  function resetTimer() { Object.assign(tState, { i: 0, rest: false, left: 30 }); }
  function stopTimer() { if (tState) { clearInterval(tState.id); tState.run = false; } }
  function tick() {
    tState.left--;
    if (tState.left <= 3 && tState.left > 0) beep(660, .08);
    if (tState.left <= 0) {
      if (!tState.rest) {
        // marca o exercício como feito
        const set = new Set(done[curDay] || []); set.add(tState.i); done[curDay] = [...set]; store.set("treino", done);
        const inp = $(`[data-ex="${tState.i}"]`, dayPanel);
        if (inp && !inp.checked) { inp.checked = true; inp.closest(".ex").classList.add("done"); $(".ck", inp.closest(".ex")).textContent = "✓"; }
        renderTabs();
        if (tState.i === tState.d.ex.length - 1) { tState.i++; stopTimer(); beep(1046, .4); confetti(); paint(); return; }
        tState.rest = true; tState.left = 30; beep(520, .3);
      } else { tState.rest = false; tState.i++; tState.left = 30; beep(); }
    }
    paint();
  }
  function paint() {
    if (!$("#timer")) return;
    const { d, i, rest, left, run } = tState;
    const fin = i >= d.ex.length;
    $("#tSec").textContent = fin ? "🎉" : left;
    $("#ringFg").style.strokeDashoffset = fin ? 0 : CIRC * (1 - left / 30);
    $("#ring").classList.toggle("rest", rest);
    $("#tPhase").textContent = fin ? "Circuito completo!" : rest ? `Descanso · a seguir ${i + 2}/${d.ex.length}` : `Exercício ${i + 1} de ${d.ex.length}`;
    $("#tName").textContent = fin ? "Parabéns! Agora descanse 2 minutos." : rest ? d.ex[i + 1][0] : d.ex[i][0];
    $("#tHint").textContent = fin ? "Caminhe devagar, alongue, respire de forma lenta e beba água." : rest ? "Respire, beba um gole de água e prepare-se." : d.ex[i][2];
    $("#tStart").textContent = fin ? "▶ Fazer de novo" : run ? "⏸ Pausar" : "▶ " + (i || left < 30 || rest ? "Continuar" : "Começar");
  }

  renderTabs(); renderDay();

  /* ---------- Benefícios ---------- */
  $("#benGrid").innerHTML = G.beneficios.map((b) => `<div class="ben reveal"><span>${b.icone}</span><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></div>`).join("");

  /* ---------- Quiz ---------- */
  const Q = [
    { q: "Quanto tempo de atividade física aeróbica moderada a OMS recomenda por semana?", o: ["30 a 60 minutos", "150 a 300 minutos", "10 horas", "Só aos fins de semana"], c: 1, e: "A OMS recomenda de 150 a 300 minutos por semana — e qualquer quantidade de movimento é melhor do que permanecer inativo." },
    { q: "Qual parte da melancia vira vinagrete no guia?", o: ["As sementes", "A casca verde externa", "A parte branca (entrecasca)", "A polpa vermelha"], c: 2, e: "Depois de consumir a parte vermelha, reserve a parte branca antes de descartar a casca externa." },
    { q: "O bolo de casca de banana é adoçado com…", o: ["Açúcar refinado", "Mel", "Adoçante", "Leite condensado"], c: 1, e: "Sem açúcar refinado: ½ xícara de mel. Mesmo assim, deve ser consumido com moderação." },
    { q: "Exercícios de fortalecimento muscular devem ser feitos em pelo menos…", o: ["2 dias da semana", "1 dia por mês", "Todos os dias, 2 horas", "Não são necessários"], c: 0, e: "Fortalecimento muscular em pelo menos 2 dias da semana, respeitando a capacidade de cada pessoa." },
    { q: "É preciso sentir dor para o exercício trazer benefícios?", o: ["Sim, sem dor não há resultado", "Não, não é necessário sentir dor", "Só nos primeiros dias", "Depende do dia"], c: 1, e: "Faça os movimentos devagar, respeite seus limites e não prenda a respiração." },
    { q: "Por que o suco de casca de abacaxi ajuda no controle da pressão?", o: ["Porque tem muito sal", "Porque é rico em potássio e tem efeito diurético natural", "Porque tem açúcar", "Porque é gelado"], c: 1, e: "O potássio ajuda a equilibrar o sódio, e o efeito diurético reduz o acúmulo de líquidos — e são só ≈18 kcal por copo." }
  ];
  let qi = 0, score = 0;
  const quizBox = $("#quizBox");
  function renderQ() {
    if (qi >= Q.length) {
      const msg = score === Q.length ? "Perfeito! Você é referência de saúde na comunidade! 🏆" : score >= 4 ? "Muito bem! Cuidar da rotina é cuidar da vida. 💚" : "Bom começo! Que tal rever as receitas e o plano de movimento? 🌿";
      quizBox.innerHTML = `<div class="q-end"><div class="score">${score}/${Q.length}</div><h3 style="margin:10px 0">${msg}</h3><button class="btn btn-primary" id="qAgain">Jogar de novo</button></div>`;
      if (score >= 4) confetti();
      $("#qAgain").onclick = () => { qi = 0; score = 0; renderQ(); };
      return;
    }
    const it = Q[qi];
    quizBox.innerHTML = `<div class="q-top"><span>Pergunta ${qi + 1} de ${Q.length}</span><span>Acertos: ${score}</span></div>
      <h3>${esc(it.q)}</h3><div class="opts">${it.o.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join("")}</div>`;
  }
  quizBox.addEventListener("click", (e) => {
    const b = e.target.closest(".opt"); if (!b || b.disabled) return;
    const it = Q[qi], pick = +b.dataset.o;
    $$(".opt", quizBox).forEach((x, i) => { x.disabled = true; if (i === it.c) x.classList.add("right"); });
    if (pick === it.c) score++; else b.classList.add("wrong");
    quizBox.insertAdjacentHTML("beforeend", `<p class="explain">${pick === it.c ? "✅ Isso mesmo! " : "💡 "}${esc(it.e)}</p>
      <button class="btn btn-primary q-next" id="qNext">${qi === Q.length - 1 ? "Ver resultado" : "Próxima →"}</button>`);
    $("#qNext").onclick = () => { qi++; renderQ(); };
  });
  renderQ();

  /* ---------- Livro / lightbox ---------- */
  const N = 33, pad = (n) => String(n).padStart(2, "0");
  $("#bookGrid").innerHTML = Array.from({ length: N }, (_, i) => `
    <button class="pg" data-i="${i}" aria-label="Abrir página ${i + 1}"><img src="img/thumbs/p${pad(i + 1)}.webp" alt="Página ${i + 1}" loading="lazy" width="280" height="396"><span>${i + 1}</span></button>`).join("");
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let lbi = 0;
  function openPage(i) {
    lbi = (i + N) % N;
    lbImg.src = `img/paginas/p${pad(lbi + 1)}.webp`;
    lbImg.alt = `Página ${lbi + 1} do Guia de Saúde: Sabor que Cuida`;
    $("#lbCap").textContent = `Página ${lbi + 1} de ${N}`;
    const nx = new Image(); nx.src = `img/paginas/p${pad(((lbi + 1) % N) + 1)}.webp`;
    if (!lb.open) lb.showModal();
  }
  $("#bookGrid").addEventListener("click", (e) => { const b = e.target.closest(".pg"); if (b) openPage(+b.dataset.i); });

  /* ---------- Livro 3D (folhear) ---------- */
  const book = $("#book"), L = Math.ceil(N / 2);
  let turned = 0;
  const pageSrc = (n) => `img/paginas/p${pad(n)}.webp`;
  book.innerHTML = Array.from({ length: L }, (_, i) => {
    const f = 2 * i + 1, b = 2 * i + 2;
    return `<div class="leaf" data-l="${i}" style="z-index:${L - i}">
      <div class="fc front"><img data-src="${pageSrc(f)}" alt="Página ${f}"></div>
      ${b <= N ? `<div class="fc back"><img data-src="${pageSrc(b)}" alt="Página ${b}"></div>`
               : `<div class="fc back blank">Cuidar da saúde é cuidar da vida, da família e da comunidade. 💚</div>`}
    </div>`;
  }).join("");
  const leaves = $$(".leaf", book);
  const loadNear = () => leaves.forEach((lf, i) => {
    if (Math.abs(i - turned) <= 2 || Math.abs(i - (turned - 1)) <= 2)
      $$("img[data-src]", lf).forEach((im) => { im.src = im.dataset.src; delete im.dataset.src; });
  });
  function showBook(animIdx) {
    leaves.forEach((lf, i) => {
      const t = i < turned;
      lf.classList.toggle("turned", t);
      lf.style.zIndex = t ? i + 1 : L - i;
    });
    if (animIdx != null) {
      const lf = leaves[animIdx];
      lf.classList.add("moving");
      setTimeout(() => lf.classList.toggle("moving", false), 1000);
    }
    book.classList.toggle("closed", turned === 0);
    book.classList.toggle("end", turned === L);
    $("#fInfo").textContent = turned === 0 ? "Capa" : turned === L ? "Fim · obrigado!" :
      `Páginas ${turned * 2}–${Math.min(turned * 2 + 1, N)} de ${N}`;
    $("#fPrev").disabled = turned === 0;
    $("#fNext").disabled = turned === L;
    $("#fRange").value = turned;
    loadNear();
  }
  const turn = (d) => {
    const n = Math.max(0, Math.min(L, turned + d));
    if (n === turned) return;
    const idx = d > 0 ? turned : n;
    turned = n; showBook(idx);
  };
  book.addEventListener("click", (e) => {
    const r = book.getBoundingClientRect();
    const mid = turned === 0 ? r.left + r.width * 0.25 : turned === L ? r.left + r.width * 0.75 : r.left + r.width / 2;
    turn(e.clientX >= mid ? 1 : -1);
  });
  book.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); turn(-1); }
  });
  let bx = null;
  book.addEventListener("touchstart", (e) => { bx = e.touches[0].clientX; }, { passive: true });
  book.addEventListener("touchend", (e) => {
    if (bx == null) return;
    const dx = e.changedTouches[0].clientX - bx; bx = null;
    if (Math.abs(dx) > 40) { e.preventDefault(); turn(dx < 0 ? 1 : -1); }
  });
  $("#fPrev").onclick = () => turn(-1);
  $("#fNext").onclick = () => turn(1);
  $("#fRange").addEventListener("input", (e) => { turned = +e.target.value; showBook(); });
  $("#fZoom").onclick = () => openPage(turned === 0 ? 0 : Math.min(N - 1, turned * 2 - 1));
  showBook();
  $("#lbPrev").onclick = () => openPage(lbi - 1);
  $("#lbNext").onclick = () => openPage(lbi + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest("[data-close]")) lb.close(); });
  addEventListener("keydown", (e) => {
    if (!lb.open) return;
    if (e.key === "ArrowRight") openPage(lbi + 1);
    if (e.key === "ArrowLeft") openPage(lbi - 1);
  });
  let sx = null;
  lbImg.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lbImg.addEventListener("touchend", (e) => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) openPage(lbi + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* ---------- Autores ---------- */
  $("#authorList").innerHTML = G.autores.map((a) => `<li>${esc(a)}</li>`).join("");
  $("#orientador").textContent = G.orientador;

  /* ---------- Título letra a letra ---------- */
  $$(".split").forEach((el) => {
    const t = el.textContent;
    el.innerHTML = [...t].map((c, i) => `<span class="ch" style="--i:${i}" aria-hidden="true">${esc(c)}</span>`).join("");
    el.setAttribute("aria-label", t);
  });

  /* ---------- Capa 3D segue o ponteiro ---------- */
  const fine = matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cover = $("#cover3d");
  if (fine && cover) {
    $("#inicio").addEventListener("pointermove", (e) => {
      const r = cover.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      cover.style.setProperty("--ry", (x * 30).toFixed(2) + "deg");
      cover.style.setProperty("--rx", (-y * 20).toFixed(2) + "deg");
    });
    $("#inicio").addEventListener("pointerleave", () => { cover.style.setProperty("--ry", "0deg"); cover.style.setProperty("--rx", "0deg"); });
  }

  /* ---------- Tilt nos cartões de receita ---------- */
  if (fine) {
    grid.addEventListener("pointermove", (e) => {
      const c = e.target.closest(".rcard"); if (!c) return;
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", ((px - .5) * 12).toFixed(2) + "deg");
      c.style.setProperty("--rx", ((.5 - py) * 10).toFixed(2) + "deg");
      c.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      c.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    });
    grid.addEventListener("pointerout", (e) => {
      const c = e.target.closest(".rcard");
      if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--ry", "0deg"); c.style.setProperty("--rx", "0deg"); }
    });
  }

  /* ---------- Equipe ---------- */
  $("#teamRow").innerHTML = G.receitas.map((r) => `
    <button class="member" data-id="${r.id}"><span class="av"><img src="${r.foto}" alt="" loading="lazy"></span>
      <b>${esc(r.quem)}</b><small>${esc(r.nome)}</small></button>`).join("") + `
    <a class="member" href="#movimento"><span class="av"><img src="img/equipe/margarethath.webp" alt="" loading="lazy"></span>
      <b>Margarethath</b><small>Fisioterapeuta · Movimento em casa</small></a>`;
  $("#teamRow").addEventListener("click", (e) => { const m = e.target.closest("button.member"); if (m) openRecipe(m.dataset.id); });

  /* ---------- Cardápio da semana ---------- */
  const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
  const sugestao = ["suco", "abobora", "omelete", "farofa", "vinagrete", "carne", "bolo"];
  let menu = store.get("cardapio", sugestao);
  if (!Array.isArray(menu) || menu.length !== 7) menu = sugestao.slice();
  const menuDays = $("#menuDays");
  const byId = (id) => G.receitas.find((r) => r.id === id);
  menuDays.innerHTML = DIAS.map((d, i) => `
    <div class="mday" data-d="${i}">
      <div class="pic"></div>
      <div class="in">
        <label for="dia${i}">${d}</label>
        <select id="dia${i}" data-d="${i}">
          <option value="">— escolha —</option>
          ${G.receitas.map((r) => `<option value="${r.id}">${esc(r.nome)}</option>`).join("")}
        </select>
        <button class="open" data-open="${i}">Ver receita →</button>
      </div>
    </div>`).join("");
  function paintMenu(pop) {
    $$(".mday", menuDays).forEach((el, i) => {
      const r = byId(menu[i]);
      $("select", el).value = r ? r.id : "";
      const pic = $(".pic", el);
      pic.classList.toggle("none", !r);
      pic.style.backgroundImage = r ? `url(${r.img})` : "";
      pic.textContent = r ? "" : "🍽️";
      $(".open", el).hidden = !r;
      if (pop === true || pop === i) { el.classList.toggle("pop", false); void el.offsetWidth; el.classList.add("pop"); }
    });
    const picked = menu.map(byId).filter(Boolean);
    $("#jarNum").textContent = picked.length;
    $("#jarFill").style.height = (picked.length / 7) * 100 + "%";
    $("#sumTitle").textContent = picked.length === 1 ? "parte de alimento salva do lixo" : "partes de alimentos salvas do lixo";
    $("#sumList").innerHTML = picked.length
      ? menu.map((id, i) => byId(id) ? `<li>♻️ ${esc(byId(id).salva)}<small>${DIAS[i]} · ${esc(byId(id).nome)}</small></li>` : "").join("")
      : `<li>Escolha receitas para ver o que deixa de ir para o lixo.</li>`;
    store.set("cardapio", menu);
  }
  menuDays.addEventListener("change", (e) => {
    const s = e.target.closest("select"); if (!s) return;
    menu[+s.dataset.d] = s.value; paintMenu(+s.dataset.d);
  });
  menuDays.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) openRecipe(menu[+b.dataset.open]); });
  $("#shuffle").onclick = () => {
    const ids = G.receitas.map((r) => r.id).sort(() => Math.random() - .5);
    menu = DIAS.map((_, i) => ids[i % ids.length]); paintMenu(true);
    confetti();
  };
  $("#clearMenu").onclick = () => { menu = Array(7).fill(""); paintMenu(true); };
  paintMenu();

  observe();

  /* ---------- Link direto para receita (#receita-id) ---------- */
  const m = location.hash.match(/^#receita-(\w+)/);
  if (m && G.receitas.some((r) => r.id === m[1])) openRecipe(m[1]);
})();
