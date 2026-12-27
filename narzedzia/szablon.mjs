// Wspólny nagłówek, menu i stopka: jedno źródło w narzedzia/szablon/, wstawiane do wszystkich stron.
// Po zmianie w narzedzia/szablon/*.html uruchomić z głównego folderu:  node narzedzia/szablon.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
const S = "narzedzia/szablon/";
const CZESCI = { naglowek: readFileSync(S + "naglowek.html", "utf8"), stopka: readFileSync(S + "stopka.html", "utf8") };
const strony = ["index.html"];
for (const d of readdirSync(".", { withFileTypes: true })) if (d.isDirectory() && existsSync(`${d.name}/index.html`)) strony.push(`${d.name}/index.html`);
for (const d of readdirSync("poradnik")) if (existsSync(`poradnik/${d}/index.html`)) strony.push(`poradnik/${d}/index.html`);
for (const p of strony) {
  const przed = readFileSync(p, "utf8");
  let t = przed;
  for (const [n, html] of Object.entries(CZESCI))
    t = t.replace(new RegExp(`<!-- ${n}:start -->[\\s\\S]*?<!-- ${n}:koniec -->`), () => `<!-- ${n}:start -->\n${html}  <!-- ${n}:koniec -->`);
  if (t !== przed) { writeFileSync(p, t); console.log("zmieniono", p); }
}
