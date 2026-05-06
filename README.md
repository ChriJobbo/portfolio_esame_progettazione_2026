# Portfolio — sito personale

Sito portfolio personale con bio, lavori e contatti.

## Obiettivo
Questo sito rappresenta una vetrina personale: presenta una breve **bio**, una selezione di **progetti/lavori** e i **contatti** per essere raggiunto facilmente.

## Stack tecnologico
- **HTML5**
- **CSS3**
- **JavaScript vanilla**
- **Google Fonts**

## Struttura delle pagine
- **`index.html`**: home con accesso rapido a bio, portfolio e contatti.
- **`bio.html`**: presentazione personale + competenze e strumenti.
- **`portfolio.html`**: elenco dei lavori con link alle pagine di dettaglio.
- **`lavoro-1.html`**: scheda progetto 1 (obiettivo, processo, risultato).
- **`lavoro-2.html`**: scheda progetto 2 (obiettivo, processo, risultato).
- **`lavoro-3.html`**: scheda progetto 3 (obiettivo, processo, risultato).
- **`contatti.html`**: email e link ai canali principali.

## Struttura delle cartelle
- **`/css`**: fogli di stile (attualmente `css/style.css`).
- **`/img`**: immagini e asset grafici (da inserire qui).
- **`/js`**: script JavaScript (attualmente `js/main.js`).

## Palette colori
La palette è definita in `css/style.css` tramite variabili CSS:
- **Background**: `#ffffff`
- **Testo**: `#111111`
- **Testo secondario**: `#555555`
- **Bordi**: `#eeeeee`
- **Superficie (card/hero)**: `#fafafa`

## Font scelti
- **Nome**: Inter
- **Uso**: titoli e testo (font principale del sito)
- **Link Google Fonts**: `https://fonts.google.com/specimen/Inter`

## Comandi utili
Apri il sito in locale:
- **macOS (Finder)**:

```bash
open index.html
```

Server locale (consigliato per testare i link come in hosting):
- **Python 3**:

```bash
python3 -m http.server 8000
```

Poi visita `http://localhost:8000` nel browser.
