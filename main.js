// Dane kontaktowe w jednym miejscu — zmiana tutaj podmienia numer na całej stronie.
const KONTAKT = {
  telefon: "+48 608 590 939",
  email: "biuro@homemotion.pl",
  instagram: "https://www.instagram.com/homemotion.pl/",
};

(() => {
  const tel = "tel:" + KONTAKT.telefon.replace(/\s/g, "");
  document.querySelectorAll("[data-phone]").forEach(a => { a.href = tel; a.textContent = KONTAKT.telefon; });
  document.querySelectorAll("[data-phone-btn]").forEach(a => { a.href = tel; });
  // Numer bez +48 (np. w nagłówku)
  const krotki = KONTAKT.telefon.replace(/^\+48\s*/, "");
  document.querySelectorAll("[data-phone-short]").forEach(a => { a.href = tel; a.setAttribute("aria-label", "Zadzwoń: " + krotki); const s = a.querySelector("span"); if (s) s.textContent = krotki; });
  document.querySelectorAll("[data-instagram]").forEach(a => { a.href = KONTAKT.instagram; });

  // Wersja robocza (adresy *.pages.dev): mały znacznik w rogu, żeby nie pomylić z prawdziwą stroną.
  if (location.hostname.endsWith(".pages.dev")) {
    const znak = document.createElement("div");
    znak.textContent = location.hostname.startsWith("roboczy.") ? "WERSJA ROBOCZA" : "PODGLĄD";
    znak.setAttribute("aria-hidden", "true");
    znak.style.cssText = "position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:9999;padding:5px 10px;border-radius:0 0 6px 6px;background:#f0a93b;color:#121b2e;font:700 12px/1 system-ui,sans-serif;letter-spacing:.06em;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.25)";
    document.body.appendChild(znak);
  }

  // Elementy z data-r pojawiają się przy przewijaniu (bez skryptu są widoczne od razu)
  const pokazuj = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); pokazuj.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  const obserwuj = () => document.querySelectorAll("[data-r]:not(.in)").forEach(el => pokazuj.observe(el));
  obserwuj();

  // Podstrony usług (np. /fotografia-nieruchomosci/) nie mają filmu, galerii ani formularza: dalej tylko strona główna.
  if (!document.querySelector(".hero")) return;

  // Film: jeśli pliku jeszcze nie ma, zostaje tło zastępcze
  const video = document.querySelector(".hero-video");
  // Przeglądarka zgłasza błąd także przy wersji pominiętej (np. „na telefon” na komputerze), dlatego liczy się dopiero ostatnia.
  const zrodla = video.querySelectorAll("source");
  const hide = () => video.classList.add("missing");
  zrodla[zrodla.length - 1].addEventListener("error", hide);
  video.addEventListener("error", hide);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { video.removeAttribute("autoplay"); video.pause(); }

  // Przycisk pauzy w rogu filmu
  const stop = document.querySelector(".film-stop");
  const stan = () => { stop.classList.toggle("off", video.paused); stop.setAttribute("aria-label", video.paused ? "Odtwórz film" : "Zatrzymaj film"); };
  stop.addEventListener("click", () => { if (video.paused) video.play().catch(() => {}); else video.pause(); });
  video.addEventListener("play", stan);
  video.addEventListener("pause", stan);
  stan();

  // Galeria sesji: pliki w assets/sesje/<folder>/NN.webp (duże) i NN-m.webp (miniatury), 01 = okładka.
  // NOWA SESJA: wrzuć zdjęcia do assets/sesje/<folder>/ i dopisz linijkę NA GÓRZE listy (najnowsza pierwsza).
  // dzielnica może być pusta ("") — np. dla Ząbek, Marek.
  const SESJE = [
    { folder: "marki-butrymow",  miasto: "Marki",    dzielnica: "",            ulica: "ul. Butrymów",       zdjec: 13 },
    { folder: "warszawski-swit", miasto: "Warszawa", dzielnica: "Targówek",   ulica: "ul. Warszawski Świt", zdjec: 14 },
    { folder: "polna",           miasto: "Warszawa", dzielnica: "Śródmieście", ulica: "ul. Polna",          zdjec: 10 },
    { folder: "skrajna",         miasto: "Ząbki",    dzielnica: "",            ulica: "ul. Skrajna",        zdjec: 4 },
  ];
  const NA_START = 6; // tyle kafelków widać od razu, reszta pod „Pokaż wszystkie”
  const tytul = s => [s.ulica, s.dzielnica, s.miasto].filter(Boolean).join(", ");
  const siatka = document.getElementById("sesje");
  siatka.innerHTML = SESJE.map((s, i) => {
    const okl = `assets/sesje/${s.folder}/01`;
    return `<li data-r style="--d:${i % 3}"${i >= NA_START ? " hidden" : ""}>
      <button class="w-open" type="button" data-i="${i}" aria-label="Galeria: ${tytul(s)}, ${s.zdjec} zdjęć">
        <span class="w-pic"><img src="${okl}-m.webp" srcset="${okl}-m.webp 800w, ${okl}.webp 1920w" sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 570px" alt="Zdjęcie nieruchomości: ${tytul(s)}" loading="lazy" decoding="async" width="800" height="533"></span>
        <span class="w-cap"><strong>${s.ulica}</strong><span class="w-meta"><span>${[s.miasto, s.dzielnica].filter(Boolean).join(", ")}</span><span>${s.zdjec} ${s.zdjec % 10 >= 2 && s.zdjec % 10 <= 4 && ~~(s.zdjec / 10) !== 1 ? "zdjęcia" : "zdjęć"}</span></span></span>
      </button>
    </li>`;
  }).join("");
  // 2 lub 4 karty: po dwie w rzędzie, w innych przypadkach po trzy
  if ([1, 2, 4].includes(Math.min(SESJE.length, NA_START))) siatka.style.setProperty("--kol", 2);
  obserwuj();
  const wiecej = document.querySelector(".w-more");
  if (SESJE.length > NA_START) {
    wiecej.hidden = false;
    wiecej.textContent = `Pokaż wszystkie sesje (${SESJE.length})`;
    wiecej.addEventListener("click", () => { siatka.querySelectorAll("li[hidden]").forEach(li => { li.hidden = false; li.classList.add("in"); }); wiecej.hidden = true; });
  }
  const lb = document.getElementById("galeria");
  const lbImg = lb.querySelector(".lb-img");
  const lbN = lb.querySelector(".lb-n");
  let cur = null, idx = 0;
  const plik = (s, i) => `assets/sesje/${s.folder}/${String(i + 1).padStart(2, "0")}.webp`;
  const pokaz = i => {
    const n = SESJE[cur].zdjec;
    idx = (i + n) % n;
    lbImg.src = plik(SESJE[cur], idx);
    lbImg.alt = `${tytul(SESJE[cur])}, zdjęcie ${idx + 1}`;
    lbN.textContent = `${idx + 1} / ${n}`;
    [idx + 1, idx - 1].forEach(j => { new Image().src = plik(SESJE[cur], (j + n) % n); });
  };
  const otworz = (s, i) => {
    cur = s;
    lb.querySelector(".lb-title").textContent = tytul(SESJE[cur]);
    lb.showModal();
    pokaz(i);
  };
  siatka.querySelectorAll("[data-i]").forEach(b => b.addEventListener("click", () => {
    otworz(+b.dataset.i, 0);
  }));

  // Pokaz: zdjęcia z ostatniej sesji (pierwsza na liście SESJE), strzałki, palec i klik na pełny ekran
  const pok = document.getElementById("pokaz");
  const okno1 = pok.querySelector(".slides-win");
  const podpis = document.querySelector(".slides-cap");
  const ost = SESJE[0];
  let nr = 0;
  const kadr = i => {
    nr = (i + ost.zdjec) % ost.zdjec;
    const src = plik(ost, nr);
    let img = [...okno1.children].find(x => x.dataset.nr === String(nr));
    if (!img) {
      img = new Image();
      img.dataset.nr = nr; img.alt = ""; img.decoding = "async";
      img.sizes = "(max-width: 1250px) 100vw, 1170px";
      img.srcset = `${src.replace(".webp", "-m.webp")} 800w, ${src} 1920w`;
      img.src = src;
      okno1.append(img);
    }
    const ja = nr;
    img.decode().catch(() => {}).then(() => { if (ja === nr) [...okno1.children].forEach(x => x.classList.toggle("on", x === img)); });
    okno1.setAttribute("aria-label", `Powiększ zdjęcie ${nr + 1} z ${ost.zdjec}: ${tytul(ost)}`);
    podpis.querySelector("b").textContent = [ost.ulica, ost.dzielnica, ost.miasto].filter(Boolean).join(", ");
    podpis.querySelector("span").textContent = `Ostatnia sesja, zdjęcie ${nr + 1} z ${ost.zdjec}`;
  };
  kadr(0);
  pok.querySelector(".arrow-l").addEventListener("click", () => kadr(nr - 1));
  pok.querySelector(".arrow-r").addEventListener("click", () => kadr(nr + 1));
  let px = null, przesun = false;
  okno1.addEventListener("touchstart", e => { px = e.touches[0].clientX; przesun = false; }, { passive: true });
  okno1.addEventListener("touchend", e => {
    if (px === null) return;
    const dx = e.changedTouches[0].clientX - px; px = null;
    if (Math.abs(dx) > 40) { przesun = true; kadr(nr + (dx < 0 ? 1 : -1)); setTimeout(() => { przesun = false; }, 400); }
  });
  okno1.addEventListener("click", () => { if (!przesun) otworz(0, nr); });
  lb.querySelector(".lb-x").addEventListener("click", () => lb.close());
  lb.querySelector(".lb-prev").addEventListener("click", () => pokaz(idx - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => pokaz(idx + 1));
  lb.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") pokaz(idx + 1);
    if (e.key === "ArrowLeft") pokaz(idx - 1);
  });
  let x0 = null;
  const stage = lb.querySelector(".lb-stage");
  stage.addEventListener("pointerdown", e => { x0 = e.clientX; });
  stage.addEventListener("pointerup", e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) pokaz(idx + (dx < 0 ? 1 : -1));
  });
  lb.addEventListener("close", () => { lbImg.removeAttribute("src"); });

  // Formularz: wysyła zapytanie prosto na skrzynkę (FormSubmit, bez własnego serwera).
  // Gdy wysyłka się nie uda, otwiera pocztę klienta z gotową wiadomością.
  const FORM_ADRES = "biuro@homemotion.pl";
  const form = document.getElementById("quote");
  const note = form.querySelector(".form-note");
  const przycisk = form.querySelector("button[type=submit]");
  const okno = document.getElementById("wyslano");
  okno.querySelector("[data-ok-close]").addEventListener("click", () => okno.close());
  okno.addEventListener("click", e => { // klik w tło (poza okienkiem) zamyka
    const r = okno.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) okno.close();
  });
  // podgląd popupu bez wysyłania: homemotion.pl/#test-popup
  if (location.hash === "#test-popup") okno.showModal();
  // Przycisk pakietu: zaznacza pakiet i pasujący zakres w formularzu, potem przewija do kontaktu
  const ZAKRES = { Start: ["Zdjęcia"], Promocja: ["Zdjęcia", "Film", "Dron"], Premium: ["Zdjęcia", "Film", "Dron", "FPV"] };
  document.querySelectorAll("[data-pakiet]").forEach(a => a.addEventListener("click", () => {
    const p = a.dataset.pakiet;
    const r = form.querySelector(`input[name=pakiet][value="${p}"]`);
    if (r) r.checked = true;
    form.querySelectorAll("input[name=zakres]").forEach(c => { c.checked = (ZAKRES[p] || []).includes(c.value); });
  }));
  // Wejście ze strony dla deweloperów (/?dla=deweloper#kontakt): od razu zaznaczone „Firma / deweloper” i wizualizacja
  if (new URLSearchParams(location.search).get("dla") === "deweloper") {
    form.querySelector('input[name=kto][value^="Firma"]').checked = true;
    form.querySelectorAll("input[name=zakres]").forEach(c => { c.checked = c.value === "Wizualizacja inwestycji"; });
  }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const d = new FormData(form);
    if (d.get("_honey")) return; // bot
    const zakres = d.getAll("zakres").join(", ") || "do ustalenia";
    const dane = {
      "Kto": d.get("kto"),
      "Pakiet": d.get("pakiet") || "Do ustalenia",
      "Imię": d.get("imie"),
      "Adres": d.get("adres"),
      "Metraż": d.get("metraz") || "-",
      "Zakres": zakres,
      "Telefon": d.get("telefon"),
      "E-mail": d.get("email") || "-",
      "Źródło": location.href + (document.referrer ? " (wejście z: " + document.referrer + ")" : ""),
    };
    const temat = `Zapytanie ze strony: ${d.get("imie")}, ${d.get("adres")}`;
    przycisk.disabled = true;
    note.textContent = "Wysyłam…";
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${FORM_ADRES}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ ...dane, _subject: temat, _template: "table", _replyto: d.get("email") || undefined }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) !== "true") throw new Error(j.message || r.status);
      form.reset();
      note.textContent = "Dzięki! Zapytanie dotarło, oddzwonię jeszcze dziś.";
      okno.showModal();
    } catch (err) {
      console.warn("Formularz: wysyłka nie powiodła się —", err.message);
      const body = Object.entries(dane).map(([k, v]) => `${k}: ${v}`).join("\n");
      location.href = `mailto:${FORM_ADRES}?subject=${encodeURIComponent(temat)}&body=${encodeURIComponent(body)}`;
      note.textContent = "Nie udało się wysłać automatycznie, więc otworzyłem twoją pocztę z gotową wiadomością. Wystarczy ją wysłać albo zadzwonić.";
    } finally {
      przycisk.disabled = false;
    }
  });
})();
