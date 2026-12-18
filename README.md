feat: implementa client Spotify con React, Redux Toolkit e API Deezer

Applicazione web ispirata a Spotify costruita per il progetto "Spotify in
Redux". Copre la versione base, intermedia e avanzata della consegna e gli
extra: riproduzione casuale, pagina Album e tema chiaro/scuro con Context.
La conversione a TypeScript non è inclusa. I dati arrivano dall'API Deezer
tramite il proxy Strive School.
<img src="./src/img/desk.png" alt="Vista desktop" width="600">

## ARCHITETTURA E SCAFFOLDING
- Progetto Vite + React, struttura per responsabilità:
  src/component (componenti riutilizzabili), src/pages (pagine collegate
  alle rotte), src/redux (store, slice, API), src/context (tema)
- main.jsx: monta il Provider di Redux e il ThemeProvider attorno ad App
- App.jsx: BrowserRouter con rotte annidate sotto un unico Layout
  (/, /search, /preferiti, /artista/:nome, /album/:id) e rotta catch-all
  per la pagina 404
- Layout.jsx: guscio condiviso con Sidebar, MobileBar, link decorativi,
  <Outlet /> per la pagina corrente e Player sempre montato, in modo che
  la riproduzione non si interrompa cambiando pagina

## COMPONENTI (src/component)
- Sidebar: logo SVG, link Home e Preferiti con badge del numero di brani
  (selettore su state.liked), ricerca, cambio tema, pulsanti Sign Up e
  Login (solo grafici)
- MobileBar: sotto i 936px sostituisce la sidebar con navigazione, badge,
  ricerca e cambio tema
- SearchForm: input controllato; la ricerca parte da sola dopo 500 ms
  dall'ultimo tasto (debounce con useEffect, setTimeout e clearTimeout nel
  cleanup) oppure subito con Invio o GO; naviga su /search?q= con
  useNavigate e sostituisce la voce di cronologia quando si è già nei
  risultati, così il tasto "indietro" non ripercorre ogni digitazione
- SongCard: copertina con tasto play, titolo, link all'artista e
  all'album, cuore per aggiungere o togliere dai preferiti; riceve coda e
  indice per far partire il brano dalla lista in cui si trova
- Player: elemento <audio> controllato con useRef; play/pausa,
  precedente/successivo, shuffle, ripeti, barra di avanzamento con tempi
  trascorso e totale, volume, passaggio automatico al brano successivo
  (evento onEnded); gestisce l'AbortError di play() quando si cambia brano
  durante il caricamento


  <img src="./src/img/mobile.png" alt="Vista desktop" width="600">

# PAGINE (src/pages)
- Home: tre sezioni (Rock, Hip-hop, Indie), ciascuna con un artista scelto
  a caso (Math.random) e una fetch per categoria lanciata in parallelo con
  map e Promise.all; riga "Ascoltati di recente" visibile solo se non vuota
- SearchResults: legge q con useSearchParams, avvia searchSongs e annulla
  la richiesta precedente nel cleanup dell'effetto; ordinamento per
  rilevanza, titolo (localeCompare) o durata tramite toSorted, che non
  modifica lo stato nello store
- Favorites: brani salvati, conteggio e durata totale calcolati come valori
  derivati (nessun dato duplicato nello store), "Riproduci tutti" e "Svuota"
- Artist: legge :nome con useParams e carica i brani con RTK Query
  (ricerca avanzata artist:"nome")
- Album: carica l'album con RTK Query e avvia la riproduzione appena i dati
  arrivano; il titolo dell'artista rimanda alla sua pagina
- NotFound: pagina 404

<img src="./src/img/album.png" alt="Vista desktop" width="500">

# GESTIONE DELLO STATO (src/redux)
- store: configureStore con tutti i reducer, middleware di RTK Query,
  preloadedState letto da localStorage e store.subscribe per il salvataggio
- searchSlice: createAsyncThunk searchSongs con AbortSignal; stati
  loading/succeeded/failed; le richieste annullate non producono errore
- homeSlice: createAsyncThunk fetchHome per le sezioni casuali
- likedSlice: salva il brano intero; toggleLike aggiunge o rimuove,
  clearLiked svuota
- playerSlice: coda, indice, isPlaying, shuffle, repeat; azioni playQueue,
  togglePlay, setPlaying, toggleShuffle, toggleRepeat, next, prev; con lo
  shuffle next sceglie un indice casuale diverso dal corrente
- recentSlice: non ha azioni proprie, ascolta playQueue tramite
  extraReducers e tiene gli ultimi 8 brani, il più recente in cima, senza
  doppioni
- deezerApi: createApi con endpoint getArtistSongs e getAlbum; in

# Extra 
- Riproduzione casuale
- Pagina Album
- Tema chiaro/scuro con Context
<img src="./src/img/tema.png" alt="Vista desktop" width="500">
## Supporto durante lo sviluppo AI

Durante il progetto mi sono fatto aiutare da Claude (Anthropic), usato come tutor: mi ha accompagnato passo passo, spiegandomi a ogni passaggio cosa stavo costruendo e perché. Le modifiche al codice le ho applicate io, file per file.

L'aiuto ha riguardato soprattutto:

- **Redux Toolkit**: struttura dello store, creazione degli slice (ricerca, home, preferiti, player, recenti), `createAsyncThunk` per le chiamate all'API, `extraReducers`, persistenza in `localStorage` con `preloadedState` e `store.subscribe`, e RTK Query per le pagine Artista e Album.
- **Testing**: configurazione di Vitest e Testing Library con jsdom, scrittura degli 11 test (reducer, ricerca con `fetch` simulata, persistenza, pagina Preferiti) e correzione degli errori emersi durante l'esecuzione.
- **Compilazione dei file**: creazione e collegamento dei componenti, delle pagine e delle rotte, scrittura degli stili mobile-first, e risoluzione degli errori di import, di percorso e di console man mano che comparivano.
- **Rifinitura**: gestione degli errori e dei casi vuoti (per esempio l'animazione "nessun risultato"), stesura del README e dei messaggi di commit.





## Approfondimento: il disco in vinile in nontrovato.css

in altre parole possiamo aprie 
il bagraund in sotto sezioni molto comdo secone me sotto le lascio anche lapprofodimento ;)

```css
.empty-record {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background:
    conic-gradient(
      transparent 0 40%,
      rgba(255, 255, 255, 0.14) 50%,
      transparent 60% 90%,
      rgba(255, 255, 255, 0.14) 100%
    ),
    radial-gradient(
      circle closest-side,
      var(--green) 0 14%,
      #0a0a0a 15% 17%,
      transparent 18%
    ),
    repeating-radial-gradient(circle, #1c1c1c 0 2px, #0d0d0d 3px 5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  animation: empty-spin 3s linear infinite;
}
```
<img src="./src/img/erroresearc.png" alt="Vista desktop" width="500">

### Come funziona la proprietà `background`

`background` accetta più livelli separati da virgole, impilati come fogli di carta: il **primo scritto sta in cima**, l'ultimo in fondo. Qui i livelli sono tre, e ognuno è un gradiente.

| Livello | Funzione | Cosa fa |
|---|---|---|
| 3 (in fondo) | Solchi | `repeating-radial-gradient` alterna due grigi scuri ogni 5px, partendo dal centro: ne escono anelli concentrici, come i solchi di un vinile |
| 2 (in mezzo) | Etichetta | `radial-gradient` colora di verde il 14% centrale, aggiunge un sottile anello nero e poi diventa `transparent`, così sotto si vedono i solchi |
| 1 (in cima) | Riflessi | `conic-gradient` gira attorno al centro come una lancetta e crea due fasce di luce bianca all'14% di opacità |

I riflessi non sono solo estetici: un cerchio perfettamente uniforme, mentre ruota, sembrerebbe fermo. Le fasce di luce rendono visibile il movimento.

### Le altre righe

- `border-radius: 50%` trasforma il quadrato in un cerchio.
- `box-shadow` aggiunge un'ombra morbida che fa sembrare il disco appoggiato sullo sfondo.
- `animation: empty-spin 3s linear infinite` applica l'animazione `empty-spin`, definita con `@keyframes`, che ruota l'elemento di 360 gradi. Dura 3 secondi, ha velocità costante (`linear`) e si ripete all'infinito.