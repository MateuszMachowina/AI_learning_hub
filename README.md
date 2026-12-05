# AI Learning Hub

Platforma edukacyjna do nauki sztucznej inteligencji — interaktywny podręcznik i system fiszek oparty na pliku `wiedza.md`.

## 🚀 Uruchomienie lokalne

Wymaga serwera HTTP (przeglądarka blokuje `fetch` z pliku `file://`):

```bash
# Opcja 1: npx serve (Node.js)
npx serve -l 3000

# Opcja 2: Python
python -m http.server 3000

# Opcja 3: VS Code Live Server
# Prawy klik na index.html → "Open with Live Server"
```

Otwórz: `http://localhost:3000`

## 🌐 Wdrożenie na GitHub Pages

### Automatyczne (zalecane)

1. Wrzuć folder na GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TWOJA_NAZWA/ai-learning-hub.git
git push -u origin main
```

2. W ustawieniach repozytorium:
   - Settings → Pages
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)**
   - Save

3. Strona będzie dostępna pod: `https://twoja-nazwa.github.io/ai-learning-hub/`

### Dlaczego to działa?

- Plik `.nojekyll` wyłącza procesor Jekyll (który ignoruje pliki z `_`)
- `fetch` w `js/app.js` używa ścieżki względnej do origin:
  ```js
  const base = location.pathname.split('/').slice(0, -1).join('/') || '/';
  fetch(`${base}/wiedza.md`)
  ```
  Działa zarówno na `username.github.io` jak i `username.github.io/repo-name`
- Zależności (marked.js, DOMPurify) ładowane z CDN przez HTTPS

## 📁 Struktura

```
ai-learning-hub/
├── index.html          # Główny plik HTML
├── wiedza.md           # Jedyna baza wiedzy (178 KB)
├── .nojekyll           # Wyłącza Jekyll na GitHub Pages
├── css/
│   └── style.css       # Style (responsive, dark/light)
└── js/
    ├── app.js          # Koordynator aplikacji
    ├── storage.js      # localStorage (postępy, ustawienia)
    ├── markdown-parser.js  # Parser Markdown → struktura + HTML
    ├── navigation.js   # Drzewo nawigacji (rozdział→temat→sekcja→zagadnienie)
    ├── flashcards.js   # System fiszek (3 tryby, algorytm powtórek)
    └── progress.js     # Dashboard, statystyki, historia
```

## ✨ Funkcje

| Moduł | Opis |
|-------|------|
| **Podręcznik** | 3-panelowy układ: nawigacja / treść / kontekst |
| **Fiszki** | Tryby: Nowy materiał / Powtórka / Wszystkie; oceny: Nie znam / Trudne / Znam |
| **Postępy** | Dashboard, statystyki na rozdziały, historia, eksport/import JSON |
| **Wyszukiwarka** | Globalna, w czasie rzeczywistym |
| **Motywy** | Jasny / Ciemny (zapamiętywany) |
| **Responsywność** | Mobile-first, sidebary jako overlay na <900px |

## 🔧 Aktualizacja treści

Edytuj `wiedza.md` — aplikacja automatycznie odczyta nową strukturę przy odświeżeniu. Format:

```markdown
## Rozdział 1: Nazwa

### Temat 1.1: Nazwa

#### Sekcja 1.1.1: Nazwa

##### Zagadnienie: Nazwa

ID: unikalne-id

Definicja:
...

Wyjaśnienie:
...

Przykład:
...

Zastosowanie biznesowe:
...

Powiązane pojęcia:
- Pojęcie 1
- Pojęcie 2

Fiszki:
- Pytanie: Co to jest? Odpowiedź: To jest...
```

## 📄 Licencja

MIT — używaj, modyfikuj, rozwijaj.