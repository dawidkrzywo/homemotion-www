# homemotion.pl — instrukcja dla Claude

Strona firmowa Home Motion sp. z o.o. (fotografia i filmy nieruchomości, rolki, dron/FPV). Właściciel: Dawid Kołodziejek. Rozmowa po polsku.

## Jak to działa
- Kod: to repo (`dawidkrzywo/homemotion-www`), czysty HTML/CSS/JS, bez kroku budowania.
- Publikacja: Cloudflare Pages, projekt `homemotion-www`. Każdy push na `main` publikuje się sam w ~1 min.
  - adres testowy: https://homemotion-www.pages.dev
  - produkcja: https://www.homemotion.pl
- Wersja robocza (12.12.2026): gałąź `roboczy` → https://roboczy.homemotion-www.pages.dev (Cloudflare buduje podgląd każdej gałęzi poza `main`, produkcja nietknięta). Na hasło „wrzuć na roboczą”: zmiany na `roboczy` (najpierw `git merge main`, żeby była aktualna), push, link do sprawdzenia. Na hasło „publikuj roboczą”/„wrzuć na żywo”: merge `roboczy` → `main`, push. Na adresach `*.pages.dev` `main.js` pokazuje u góry znacznik „WERSJA ROBOCZA”/„PODGLĄD” (nie ma go na www.homemotion.pl; galeria nie ładuje `main.js`). Formularz na roboczej wysyła prawdziwe maile na biuro@.
- Tryb „Strona w przygotowaniu” (12.12.2026): `functions/_middleware.js` (Pages Functions) na www.homemotion.pl pokazuje planszę `w-przygotowaniu/index.html` (logo, telefon, Instagram, e-mail) ze statusem 503 + Retry-After, żeby Google nie wyrzucał podstron od razu. Przełącznik: stała `W_PRZYGOTOWANIU` na górze pliku (`false` = pełna strona). Podglądy *.pages.dev, w tym robocza, pokazują pełną stronę. Plansza była włączona 12.12.2026, potem wyłączona (`false`): Ahrefs i Search Console zgłosiły błędy 5XX na podstronach. Nie włączać na dłużej niż 1–2 dni. Plansza do obejrzenia wszędzie pod `/w-przygotowaniu/`.
- `homemotion.pl` (bez www) przekierowuje na `www` przez starego WordPressa na LH.pl (Ustawienia → Ogólne → Adres witryny = https://www.homemotion.pl). Nie ruszać tej instalacji.

## Domena, DNS, poczta (nie psuć!)
- Domena zarejestrowana w LH.pl (do 2028-01-17). DNS edytuje się w panelu LH.pl: Serwery → serwer415986 → Strony WWW → homemotion.pl → Edytuj DNS.
- Jedyny wpis strony: `CNAME www → homemotion-www.pages.dev`.
- Poczta `biuro@homemotion.pl` jest na LH.pl (MX mail21.lh.pl, SPF, DKIM, DMARC, CNAME mail/imap/smtp/pop3, SRV autodiscover). Tych wpisów NIE zmieniać.
- Hosting LH.pl (Mango 30 GB) opłacony do 2027-01-26; plan: przenieść pocztę i zrezygnować.

## Google (SEO, Search Console)
- Search Console: usługa typu „Domena” `homemotion.pl`, weryfikacja rekordem TXT `google-site-verification=…` w DNS LH.pl (osobny rekord obok SPF, nie ruszać).
- `sitemap.xml` (wszystkie podstrony), `robots.txt` (blokuje `/narzedzia/`, wskazuje sitemap). Nowa podstrona = dopisać ją do `sitemap.xml`.
- Podstrony pod frazy (03.12.2026): `/fotografia-nieruchomosci/`, `/film-nieruchomosci/`, `/zdjecia-z-drona-nieruchomosci/`, `/przelot-fpv/`, `/film-dzialki/`, `/rzut-mieszkania/` (05.12.2026), `/dla-biur-nieruchomosci/`, `/wizualizacje-dla-deweloperow/` (27.12.2026), `/poradnik/przygotowanie-mieszkania-do-sesji/`. Każda: własny title/description, H1 z frazą, FAQ, dane strukturalne (Service + FAQPage + BreadcrumbList; poradnik: Article), linki do pozostałych. Klasa `body.podstrona`, style na końcu `styles.css`; `main.js` na podstronach podmienia tylko kontakt (dalej `return`, bo nie ma `.hero`).
- Strona główna: JSON-LD `ProfessionalService` (`@id` …/#firma, telefon, e-mail, obszar, pakiety), `WebSite`, `FAQPage`; sekcja `#pytania` (FAQ) przed kontaktem; stopka z usługami i miejscowościami (z szablonu, patrz Treść).
- Mapa fraz i plan działań poza stroną: `narzedzia/seo-frazy.md`. Nowy poradnik = `poradnik/<slug>/index.html` (skopiować istniejący), sitemap, link w stopce.
- Każda podstrona ma `<link rel="canonical">` i `og:url` z adresem na `https://www.homemotion.pl/…`.
- `_headers` (Cloudflare Pages): `X-Robots-Tag: noindex` dla `homemotion-www.pages.dev` i podglądów gałęzi, żeby adres testowy nie trafiał do Google.

- Analityka: Cloudflare Web Analytics włączona w panelu Pages (03.12.2026), skrypt wstrzykuje Cloudflare, bez ciasteczek i bez banera zgód. Nie dodawać ręcznie drugiego skryptu.

## Treść
- Telefon, e-mail i Instagram: w `main.js` (obiekt `KONTAKT`), podmienia się na całej stronie. Telefon: +48 608 590 939. E-mail: biuro@homemotion.pl (kontakt@ nie istnieje). Formularz wysyła przez FormSubmit (aktywowany) na biuro@, po sukcesie popup `#wyslano` (podgląd: `/#test-popup`). Instagram: https://www.instagram.com/homemotion.pl/ (linki z atrybutem `data-instagram`).
- Wygląd (27.12.2026, na wzór pocztówkowej strony lokalu eventowego, którą wskazał Dawid): biała ramka wokół pierwszego ekranu z filmem, granat + biel + ciepła biel, szeryfowe nagłówki wersalikami, bez zaokrągleń. Tokeny kolorów i krojów w `menu.css` (ładowany przed `styles.css`, także w galerii). Bursztyn #f0a93b tylko w znaku logo i zapalonych oknach budynku.
- Nagłówek, menu wysuwane i stopka: jedno źródło w `narzedzia/szablon/naglowek.html` i `stopka.html`. Po zmianie: `node narzedzia/szablon.mjs` (wstawia je we wszystkie strony między znacznikami `naglowek:start/koniec`, `stopka:start/koniec`). Zachowanie menu: `menu.js`.
- Pakiety z cenami „od” netto (03.12.2026, na życzenie; wcześniej bez cennika): Start od 490 zł, Promocja od 990 zł (polecany), Premium od 1 790 zł; dodatek działka z wizualizacją AI od 500 zł; rzut mieszkania 2D z wymiarami od 250 zł, 2D + 3D z wizualizacją od 590 zł (05.12.2026, ceny wstępne do potwierdzenia przez Dawida; checkbox „Rzut 2D/3D” w formularzu); dla biur pierwsza sesja −30%, pakiet 5 sesji −10%. Sekcja `#pakiety`, przycisk pakietu zaznacza pakiet i zakres w formularzu (pole „Pakiet” idzie w mailu). Grupa docelowa: agenci nieruchomości (pakiety promocyjne: zdjęcia, rolki, dron).
- `/wizualizacje-dla-deweloperow/`: klikalny rysunek budynku (`inwestycja.js`, dane w atrybutach `data-*` okien) — budynek, metraże i ceny są wymyślone i tak podpisane. Prawdziwe inwestycje pokazywać dopiero za pisemną zgodą inwestora; repo jest publiczne, więc nazw też nie wpisywać. Link `/?dla=deweloper#kontakt` zaznacza w formularzu „Firma / deweloper” i „Wizualizacja inwestycji”.
- Karuzela w `#realizacje` pokazuje całą ostatnią sesję (pierwszą z listy `SESJE`).

## Filmy
- Źródła (mastery) użytkownik wrzuca do `E:\Home Motion\.Pliki źródłowe na stronę` na swoim PC. Do repo trafiają tylko wersje skompresowane.
- Wersje na film (bez dźwięku, 30 kl./s, `-movflags +faststart`):
  - H.264 1080p: `-c:v libx264 -preset slower -crf 21 -maxrate 6M -bufsize 12M` (dla wszystkich)
  - AV1 1080p: `-c:v libsvtav1 -preset 8 -crf 38` (lżejsza, dla nowszych przeglądarek)
  - H.264 720p: `-crf 22 -maxrate 3M` (telefony, `media="(max-width: 820px)"`)
  - kadr zastępczy JPG ~400 KB
- Limit Cloudflare Pages: 25 MB na plik. Cel: 3–8 MB na wersję.

## Czcionki
- Nagłówki, cena, telefon: Gilda Display 400 (`--f-head`). Reszta: Jost 300–500 (`--f`). Google Fonts, jeden link w `<head>`. Napis Michroma został tylko w plikach logo (`assets/logo/`), na stronie w nagłówku jest sam znak.

## Logo
- Znak: obrys domu (granat #121b2e albo biały) z pomarańczowym trójkątem play (#f0a93b) w środku; napis „Home Motion” Michroma 400 (jedyna grubość; wybrana zamiast Archivo, które było zbyt generyczne). Projekt: plansza Design „Logo Home Motion”, wersja 1.
- W nagłówku znak jest inline SVG ze `stroke="currentColor"` (biały nad filmem, granatowy po przewinięciu).
- Pliki: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (główny katalog); `assets/logo/` — `znak-granat.svg`, `znak-bialy.svg`, `ikona.svg`, `ikona-instagram-1080.png` (sam znak), `instagram-profilowe-1080.png` (znak + napis, aktualne profilowe IG), `logo-poziome-granat.png`, `logo-poziome-bialy.png` (przezroczyste tło).

## Realizacje (sesje zdjęciowe)
- Źródła: `E:\Home Motion\.Pliki źródłowe na stronę\Sesje\<nazwa>` na PC użytkownika.
- Na stronie tylko: miasto, dzielnica (może być pusta, np. Ząbki), ulica. Bez metrażu, opisów, nazwisk i numerów lokali.
- Pliki: `assets/sesje/<folder>/NN.webp` (1920 px, q80) i `NN-m.webp` (800 px, q74); kolejność = kolejność w galerii, `01` to okładka.
- Kafelki generuje `main.js` z listy `SESJE` (najnowsza na górze; pierwsza trafia też do karuzeli). Pierwsze 6 widać od razu, reszta pod przyciskiem „Pokaż wszystkie sesje”. W `index.html` nic nie trzeba dopisywać.
- Na PC użytkownika NIE MA Pythona (tylko atrapy ze Sklepu Windows) — nie instalować, nie szukać. Konwersja przez ffmpeg z Shutter Encodera: `C:\Program Files\Shutter Encoder\Library\ffmpeg.exe` (ma libwebp). Node jest (`node --check main.js` do sprawdzenia składni).
- Nowa sesja krok po kroku (PowerShell):
  1. Adres (miasto, dzielnica, ulica) z karty sesji w Notion (baza „Sesje HM”), np. „Butrymów 24DB1, Marki” → Marki, bez dzielnicy, ul. Butrymów.
  2. Obejrzeć kadry (arkusz miniatur), odrzucić znaki wodne i duplikaty, ustalić kolejność: okładka = najmocniejsze wnętrze, front/budynek na końcu. Nazwy plików w źródle nie wyznaczają kolejności.
  3. Folder `assets/sesje/<miasto-ulica>` (małe litery, bez polskich znaków, np. `marki-butrymow`), dla każdego zdjęcia w ustalonej kolejności (NN = 01, 02, …):
     `& $ff -y -i <źródło> -vf "scale='min(1920,iw)':-2:flags=lanczos" -c:v libwebp -quality 80 -compression_level 6 NN.webp`
     `& $ff -y -i <źródło> -vf "scale='min(800,iw)':-2:flags=lanczos" -c:v libwebp -quality 74 -compression_level 6 NN-m.webp`
  4. Dopisać wiersz NA GÓRZE listy `SESJE` w `main.js` (`folder`, `miasto`, `dzielnica`, `ulica`, `zdjec`), `node --check main.js`, commit + push, sprawdzić `assets/sesje/<folder>/01.webp` na pages.dev.
- `narzedzia/dodaj-sesje.py` robi to samo (dla komputera z Pythonem i Pillow); sortuje pliki po nazwie jako tekst, więc przy nazwach 5.jpg, 10.jpg kolejność wyjdzie zła.
- Pomijać kadry ze znakiem wodnym (Fotello, gwiazdka AI) i duplikaty.
- Klon repo w folderze o długiej ścieżce: `git -c core.longpaths=true clone …`. Commity jako `Claude <noreply@anthropic.com>` (jak dotychczasowa historia).

## Galeria (homemotion.pl/galeria)
- Portfolio bez opisów, dwie zakładki: Home Motion (`#home-motion`) i drones.dk (`#drones-dk`). Okna o dowolnym rozmiarze i kadrze, na telefonie jedno pod drugim; klik otwiera podgląd.
- Edytor (wgrywanie „+”, przesuwanie, rozmiar, kadr) jest na claude.ai: https://claude.ai/artifact/PVBg4v2G3iipEqa2F8QMWe (prywatny, limit 20 MB na plik). Strona na homemotion.pl tylko wyświetla.
- Na hasło „opublikuj galerię”: przeczytać artefakt (Artifact `read`), skopiować blok `g-data` do pliku JSON, pobrać każdy plik po id (`read` z `path` = id pliku, po jednym na wywołanie), potem
  `python3 narzedzia/galeria-sync.py <g-data.json> <folder z pobranymi plikami>` → commit + push.
- Skrypt robi: zdjęcia `assets/galeria/<id>.webp` (1920 px) i `<id>-m.webp` (800 px); filmy `<id>.mp4` (H.264 1080p), `<id>-720.mp4`, kadr `<id>.jpg`; układ `galeria/uklad.json`; usuwa pliki, których nie ma już w edytorze.
- Kod strony: `galeria/index.html`, `galeria/galeria.css`, `galeria/galeria.js`.

## Zasady pracy
- Po każdej zmianie: commit + push na `main`, potem sprawdzić homemotion-www.pages.dev.
- Wypisywać użytkownikowi, co się zmieniło na stronie (prostym językiem).
