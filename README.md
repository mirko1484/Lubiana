# Lubiana vicino a me

PWA per girare Lubiana: usa il GPS del telefono e mostra luoghi, ristoranti, birrerie e alberghi ordinati per distanza, con descrizioni, valutazioni e consigli.

## Funzioni
- **Vicino**: lista ordinata per distanza, con tempo a piedi, direzione e filtri per categoria
- **Tipologie**: Mangiare (tradizionale, carne e griglia, pesce, cucina d'autore, colazione, street food) e Bere (vino, cocktail, birra)
- **Keto**: ogni locale ha un livello (🥑●●● facile, ●●○ con accortezze, ●○○ difficile) e una nota su cosa ordinare. Il filtro "Keto ok" nasconde i posti difficili e mostra alcune frasi utili in sloveno
- **Mappa**: tutti i posti su OpenStreetMap con la tua posizione
- **Programma**: l'itinerario del 5 e 6 gennaio, con le tappe collegate ai posti
- **Albergo**: scegli l'albergo dalla lista, incolla un link di Google Maps o delle coordinate, usa la posizione attuale oppure tocca la mappa. In alto passi da "Io" ad "Albergo" per calcolare le distanze da lì
- "Portami lì" apre Google Maps con il percorso a piedi
- Puoi segnare i posti come già visti
- Quando passi a meno di 70 m da un posto ricevi un avviso con vibrazione
- Funziona anche con connessione scarsa: i file dell'app e le zone di mappa già viste restano in cache

## Pubblicazione su GitHub Pages
1. Crea un repository, per esempio `lubiana`, e carica tutti i file di questa cartella
2. Vai in Settings → Pages → Source: "Deploy from a branch", poi scegli il branch `main` e la cartella `/ (root)`
3. Dopo un minuto la trovi su `https://<utente>.github.io/lubiana/`
4. Aprila sul telefono e installala: su Chrome Android menu ⋮ → "Installa app", su Safari iPhone Condividi → "Aggiungi alla schermata Home"
5. Al primo avvio concedi il permesso per la posizione

Il GPS funziona solo in HTTPS, e GitHub Pages lo è già.

## Modificare i posti
Luoghi, categorie e programma sono tutti in `data.js`. Per aggiungere un posto copia un blocco e cambia nome, coordinate, descrizione, voto e, per i locali, `tipo`, `keto` e `ketoNota`.
Le coordinate le prendi da Google Maps tenendo premuto sul punto.
Dopo ogni modifica cambia `VERSIONE` in `sw.js` (per esempio `lubiana-v2`), così i telefoni scaricano l'aggiornamento.

## File
- `index.html`, `style.css`, `app.js`: l'app
- `data.js`: i dati
- `sw.js`, `manifest.webmanifest`, `icons/`: la parte PWA
