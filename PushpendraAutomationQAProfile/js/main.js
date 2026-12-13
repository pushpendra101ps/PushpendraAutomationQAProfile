/* =========================================================
   Automation QA Portfolio — main.js (vanilla, no deps)
   ========================================================= */
(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const chips = arr => `<div class="chips">${(arr || []).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>`;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Simple bindings ---------- */
  document.querySelectorAll("[data-bind]").forEach(el => { el.textContent = D[el.dataset.bind] || ""; });
  $("#year").textContent = new Date().getFullYear();

  const resumeBtn = $("#resumeBtn");
  if (D.resume) resumeBtn.href = D.resume; else resumeBtn.remove();

  $("#stats").innerHTML = D.stats.map(s => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`).join("");

  /* ---------- About ---------- */
  $("#aboutText").innerHTML = D.about.map(p => `<p class="reveal">${p}</p>`).join(""); // about allows <strong>
  $("#aboutFacts").innerHTML = D.facts.map(f =>
    `<li class="card reveal"><span class="ico">${f.icon}</span><div><b>${esc(f.title)}</b><small>${esc(f.text)}</small></div></li>`).join("");

  /* ---------- Skills + filters ---------- */
  const cats = ["All", ...new Set(D.skills.map(s => s.category))];
  const filters = $("#skillFilters");
  filters.innerHTML = cats.map((c, i) =>
    `<button class="filter${i === 0 ? " is-active" : ""}" role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");

  $("#skillsGrid").innerHTML = D.skills.map(s => `
    <article class="card skill-card reveal" data-cat="${esc(s.category)}">
      <div class="skill-card__head"><span class="skill-card__ico">${s.icon}</span><h3>${esc(s.title)}</h3></div>
      <p>${esc(s.blurb)}</p>
      <div class="skill-list">
        ${s.items.map(it => `
          <div class="skill-row">
            <div class="skill-row__top"><span>${esc(it.name)}</span><span>${it.level}%</span></div>
            <div class="bar" role="progressbar" aria-label="${esc(it.name)}" aria-valuenow="${it.level}" aria-valuemin="0" aria-valuemax="100"><i data-w="${it.level}"></i></div>
          </div>`).join("")}
      </div>
      ${chips(s.tags)}
    </article>`).join("");

  filters.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    filters.querySelectorAll(".filter").forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
    const cat = btn.dataset.cat;
    document.querySelectorAll(".skill-card").forEach(card => {
      const show = cat === "All" || card.dataset.cat === cat;
      card.classList.toggle("is-hidden", !show);
      if (show) fillBars(card);
    });
  });

  function fillBars(scope) {
    scope.querySelectorAll(".bar i").forEach(i => { i.style.width = i.dataset.w + "%"; });
  }

  /* ---------- Experience ---------- */
  $("#timeline").innerHTML = D.experience.map(x => `
    <li class="card tl-item reveal">
      <div class="tl-item__top">
        <div><h3>${esc(x.role)}</h3><span class="company">${esc(x.company)}</span></div>
        <span class="period">${esc(x.period)}</span>
      </div>
      <ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      ${chips(x.stack)}
    </li>`).join("");

  /* ---------- Projects ---------- */
  $("#projectsGrid").innerHTML = D.projects.map(p => `
    <article class="card project reveal">
      <div class="project__top">
        <span class="project__tag">// ${esc(p.tag)}</span>
        <div class="project__links">
          ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Code ↗</a>` : ""}
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Demo ↗</a>` : ""}
        </div>
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      ${chips(p.stack)}
      <div class="project__metrics">${(p.metrics || []).map(m => `<div><strong>${esc(m.v)}</strong><span>${esc(m.l)}</span></div>`).join("")}</div>
    </article>`).join("");

  /* ---------- Credentials ---------- */
  const cred = c => `<li class="card cred reveal"><span class="cred__ico">${c.icon}</span><div><b>${esc(c.title)}</b><small>${esc(c.by)}</small></div></li>`;
  $("#certList").innerHTML = `<li class="creds__label">Certifications</li>` + D.certifications.map(cred).join("");
  $("#eduList").innerHTML = `<li class="creds__label">Education</li>` + D.education.map(cred).join("");

  /* ---------- Contact ---------- */
  const icons = {
    email: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.1L4 7.2V17h16V7.2l-8 4.9zM19.3 7H4.7L12 11.4 19.3 7z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>'
  };
  const C = D.contact;
  const contactItems = [
    C.email && { k: "email", label: "Email", val: C.email, href: "mailto:" + C.email },
    C.linkedin && { k: "linkedin", label: "LinkedIn", val: C.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: C.linkedin },
    C.github && { k: "github", label: "GitHub", val: C.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: C.github },
    C.phone && { k: "phone", label: "Phone", val: C.phone, href: "tel:" + C.phone.replace(/\s/g, "") }
  ].filter(Boolean);
  $("#contactLinks").innerHTML = contactItems.map(c =>
    `<li><a class="card reveal" href="${esc(c.href)}" ${c.k === "linkedin" || c.k === "github" ? 'target="_blank" rel="noopener"' : ""}>
      <span class="ico">${icons[c.k]}</span><div><small>${c.label}</small><b>${esc(c.val)}</b></div></a></li>`).join("");

  // Static-site friendly: validates, then opens the visitor's mail client.
  const form = $("#contactForm"), note = $("#formNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    [...form.elements].forEach(el => {
      if (!el.name) return;
      const bad = !el.value.trim() || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
      el.classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { note.textContent = "✗ Please fill in all fields with a valid email."; note.style.color = "var(--fail)"; return; }
    const f = Object.fromEntries(new FormData(form));
    const body = `${f.message}\n\n— ${f.name} (${f.email})`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent("Portfolio enquiry from " + f.name)}&body=${encodeURIComponent(body)}`;
    note.textContent = "✓ Opening your email app…"; note.style.color = "var(--pass)";
    form.reset();
  });

  /* ---------- Typed roles ---------- */
  const typed = $("#typed");
  if (reduceMotion) typed.textContent = D.roles[0];
  else {
    let r = 0, c = 0, del = false;
    (function tick() {
      const word = D.roles[r];
      typed.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; r = (r + 1) % D.roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    })();
  }

  /* ---------- Terminal animation ---------- */
  const term = $("#terminal");
  const lines = [
    ['<span class="t-acc">$</span> mvn test -Dsuite=regression -Dbrowser=chrome', 600],
    ['<span class="t-dim">[INFO] Running RegressionSuite on 4 parallel threads…</span>', 500],
    ['<span class="t-pass">  ✓</span> LoginTests             <span class="t-dim">24 passed</span>', 260],
    ['<span class="t-pass">  ✓</span> CheckoutFlowTests      <span class="t-dim">38 passed</span>', 260],
    ['<span class="t-pass">  ✓</span> PaymentApiTests        <span class="t-dim">52 passed</span>', 260],
    ['<span class="t-pass">  ✓</span> UserProfileTests       <span class="t-dim">19 passed</span>', 260],
    ['<span class="t-warn">  ↻</span> SearchTests            <span class="t-dim">1 retried → passed</span>', 260],
    ['<span class="t-pass">  ✓</span> OrderHistoryApiTests   <span class="t-dim">31 passed</span>', 400],
    ['', 100],
    ['<span class="t-pass">Tests: 164 passed</span>, <span class="t-fail">0 failed</span>  <span class="t-dim">· 3m 12s</span>', 300],
    ['<span class="t-dim">[INFO] Allure report → target/allure-report/index.html</span>', 300],
    ['<span class="t-pass">BUILD SUCCESS</span> 🚀', 0]
  ];
  if (reduceMotion) term.innerHTML = lines.map(l => l[0]).join("\n");
  else {
    let i = 0;
    const next = () => {
      if (i >= lines.length) { setTimeout(() => { term.innerHTML = ""; i = 0; next(); }, 5000); return; }
      term.innerHTML += (i ? "\n" : "") + lines[i][0];
      setTimeout(next, lines[i++][1]);
    };
    setTimeout(next, 500);
  }

  /* ---------- Reveal on scroll + skill bars ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-visible");
    if (en.target.classList.contains("skill-card")) fillBars(en.target);
    io.unobserve(en.target);
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* ---------- Nav: scroll state, active link, mobile menu ---------- */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 10), { passive: true });

  const setMenu = open => { links.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
  burger.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.addEventListener("click", e => { if (e.target.matches("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  const navAnchors = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) navAnchors.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

  /* ---------- Theme (persisted) ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });
})();
