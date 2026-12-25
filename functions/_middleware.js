// Tryb „Strona w przygotowaniu” na produkcji.
// Gdy W_PRZYGOTOWANIU = true, na www.homemotion.pl każdy adres pokazuje /w-przygotowaniu/.
// Wersja robocza (roboczy.homemotion-www.pages.dev) i inne podglądy działają normalnie.
// Żeby wrócić z pełną stroną: ustawić false (albo usunąć ten plik), commit + push na main.
const W_PRZYGOTOWANIU = false;

const PRODUKCJA = ["www.homemotion.pl", "homemotion.pl"];
// Pliki potrzebne samej planszy (tło, ikonki) i dla wyszukiwarek.
const PRZEPUSZCZAJ = /^\/(w-przygotowaniu\/|assets\/hero-poster\.jpg$|assets\/logo\/|favicon|apple-touch-icon|robots\.txt$)/;

export async function onRequest({ request, next, env }) {
  const url = new URL(request.url);
  if (!W_PRZYGOTOWANIU || !PRODUKCJA.includes(url.hostname) || PRZEPUSZCZAJ.test(url.pathname)) {
    return next();
  }
  const plansza = await env.ASSETS.fetch(new URL("/w-przygotowaniu/", url));
  // 503 + Retry-After: Google traktuje to jako chwilową przerwę i nie wyrzuca od razu podstron z wyników.
  return new Response(plansza.body, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Retry-After": "86400", "Cache-Control": "no-store" },
  });
}
