// Nagłówek i wysuwane menu (wszystkie strony, także galeria).
(() => {
  const html = document.documentElement;
  const top = document.querySelector(".top");
  const panel = document.getElementById("menu");
  if (!top || !panel) return;
  const otworz = top.querySelector(".burger");
  const zamknij = panel.querySelector(".burger");
  const hero = document.querySelector(".hero, .p-hero");

  // Nad zdjęciem przezroczysty; niżej chowa się przy przewijaniu w dół i wraca jako biały pasek przy przewijaniu w górę.
  let y0 = window.scrollY;
  const onScroll = () => {
    const y = Math.max(0, window.scrollY);
    const za = hero ? y > hero.offsetHeight - 90 : true;
    top.classList.toggle("solid", za);
    if (!za) top.classList.remove("away");
    else if (Math.abs(y - y0) > 6) top.classList.toggle("away", !!hero && y > y0);
    if (Math.abs(y - y0) > 6) y0 = y;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  panel.inert = true;
  const ustaw = open => {
    if (open) { // krzyżyk dokładnie tam, gdzie były trzy kreski
      const r = otworz.getBoundingClientRect();
      zamknij.style.top = r.top + "px";
      zamknij.style.right = document.documentElement.clientWidth - r.right + "px";
    }
    html.classList.toggle("menu-open", open);
    panel.inert = !open;
    otworz.setAttribute("aria-expanded", String(open));
    (open ? zamknij : otworz).focus({ preventScroll: true });
  };
  otworz.addEventListener("click", () => ustaw(true));
  zamknij.addEventListener("click", () => ustaw(false));
  document.querySelector(".dim").addEventListener("click", () => ustaw(false));
  panel.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    html.classList.remove("menu-open"); panel.inert = true; otworz.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("keydown", e => {
    if (!html.classList.contains("menu-open")) return;
    if (e.key === "Escape") { e.stopPropagation(); ustaw(false); return; }
    if (e.key !== "Tab") return;
    const f = [...panel.querySelectorAll("a, button")];
    const a = e.shiftKey ? f[0] : f[f.length - 1];
    if (document.activeElement === a) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
  });
  // lista „Usługi” znika po Escape
  document.querySelectorAll(".nav-item").forEach(li => {
    li.addEventListener("keydown", e => { if (e.key === "Escape") li.classList.add("shut"); });
    li.addEventListener("mouseleave", () => li.classList.remove("shut"));
    li.addEventListener("focusout", e => { if (!li.contains(e.relatedTarget)) li.classList.remove("shut"); });
  });
})();
