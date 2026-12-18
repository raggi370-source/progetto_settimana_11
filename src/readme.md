feat: implementa client Spotify con React, Redux Toolkit e API Deezer

Applicazione web ispirata a Spotify costruita per il progetto "Spotify in
Redux". Copre la versione base, intermedia e avanzata della consegna e gli
extra: riproduzione casuale, pagina Album e tema chiaro/scuro con Context.
La conversione a TypeScript non è inclusa. I dati arrivano dall'API Deezer
tramite il proxy Strive School.
<img src="./img/desk.png" alt="Vista desktop" width="600">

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


  <img src="./img/mobile.png" alt="Vista desktop" width="500">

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

<img src="./img/album.png" alt="Vista desktop" width="500">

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
<img src="./img/tema.png" alt="Vista desktop" width="500">

