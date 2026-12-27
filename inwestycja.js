// Strona dla deweloperów: kliknięcie okna na elewacji pokazuje kartę mieszkania (dane przykładowe w atrybutach data-*).
(() => {
  const okna = [...document.querySelectorAll(".unit")];
  const el = id => document.getElementById(id);
  if (!okna.length) return;
  const wybierz = g => {
    okna.forEach(o => o.setAttribute("aria-pressed", String(o === g)));
    const d = g.dataset;
    el("pk-n").textContent = "Mieszkanie " + d.n;
    el("pk-s").textContent = d.s;
    el("pk-p").textContent = d.p;
    el("pk-m").textContent = d.m;
    el("pk-k").textContent = d.k;
    el("pk-c").textContent = d.c || "–";
  };
  okna.forEach((g, i) => {
    g.addEventListener("click", () => wybierz(g));
    g.tabIndex = -1;
    g.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); wybierz(g); return; }
      const krok = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 }[e.key];
      const n = krok && okna[i + krok];
      if (!n) return;
      e.preventDefault(); g.tabIndex = -1; n.tabIndex = 0; n.focus(); wybierz(n);
    });
  });
  const start = okna.find(o => o.dataset.n === "3.02") || okna[0];
  start.tabIndex = 0;
  wybierz(start);
})();
