// Dati dell'app: luoghi, categorie e programma.
// Per aggiungere un posto basta copiare un blocco e cambiare i campi.
// voto = valutazione personale da 1 a 5.
// tipo = tipologia (vedi TIPI), keto = 1–3 con ketoNota.

const CATEGORIE = {
  vedere:   { nome: "Da vedere", icona: "🏛️", colore: "#1F6FEB" },
  mangiare: { nome: "Mangiare",  icona: "🍽️", colore: "#D9480F" },
  bere:     { nome: "Bere",      icona: "🍷", colore: "#B02A5B" },
  dormire:  { nome: "Dormire",   icona: "🛏️", colore: "#7048E8" },
  utile:    { nome: "Utile",     icona: "🅿️", colore: "#2B8A3E" },
};

// Tipologie dentro Mangiare e Bere
const TIPI = {
  mangiare: {
    tradizionale: { nome: "Tradizionale", icona: "🥘" },
    carne:        { nome: "Carne e griglia", icona: "🥩" },
    pesce:        { nome: "Pesce", icona: "🐟" },
    autore:       { nome: "Cucina d'autore", icona: "👨‍🍳" },
    colazione:    { nome: "Colazione", icona: "🍳" },
  },
  bere: {
    vino:     { nome: "Vino", icona: "🍷" },
    cocktail: { nome: "Cocktail", icona: "🍸" },
    birra:    { nome: "Birra", icona: "🍺" },
  },
};

// Livelli keto
const KETO = {
  3: { nome: "Keto facile", colore: "#2B8A3E" },
  2: { nome: "Keto con accortezze", colore: "#C77700" },
  1: { nome: "Keto difficile", colore: "#C92A2A" },
};

// Frasi utili in sloveno
const FRASI_KETO = [
  ["Senza pane, per favore", "Brez kruha, prosim"],
  ["Insalata al posto delle patate, per favore", "Namesto krompirja solato, prosim"],
  ["Senza zucchero", "Brez sladkorja"],
  ["C'è farina o zucchero in questo piatto?", "Ali je v tej jedi moka ali sladkor?"],
  ["Vino secco", "Suho vino"],
];

const LUOGHI = [
  // ---------- DA VEDERE ----------
  { id: "presernov", cat: "vedere", nome: "Prešernov trg e Triplo Ponte", lat: 46.05142, lng: 14.50614,
    desc: "Il cuore della città: piazza con la chiesa francescana rosa, la statua del poeta Prešeren e i tre ponti di Plečnik sulla Ljubljanica.",
    voto: 5, consiglio: "Passaci sia di giorno sia la sera con le luminarie: è il punto di ritrovo di tutti.", durata: "15 min" },
  { id: "draghi", cat: "vedere", nome: "Ponte dei Draghi", lat: 46.05222, lng: 14.51036,
    desc: "Ponte liberty del 1901 con i quattro draghi in rame, simbolo di Lubiana.",
    voto: 4, consiglio: "Foto di rito coi draghi, poi scendi verso il mercato lungo il fiume.", durata: "10 min" },
  { id: "mercato", cat: "vedere", nome: "Mercato centrale (Plečnik)", lat: 46.05128, lng: 14.50870,
    desc: "Bancarelle di prodotti locali e il lungo colonnato di Plečnik affacciato sul fiume.",
    voto: 4, consiglio: "Meglio la mattina. Assaggia miele, formaggi e un panino al pesce fritto.", durata: "30 min", orari: "Lun–Sab mattina" },
  { id: "cattedrale", cat: "vedere", nome: "Cattedrale di San Nicola", lat: 46.05075, lng: 14.50820,
    desc: "Cattedrale barocca con affreschi interni e due porte in bronzo scolpite con la storia della Slovenia.",
    voto: 4, consiglio: "Guarda bene le porte di bronzo anche se non entri.", durata: "15 min" },
  { id: "funicolare", cat: "utile", nome: "Funicolare per il castello", lat: 46.04970, lng: 14.50930,
    desc: "Stazione a valle della funicolare (Krekov trg): in un minuto sei in cima al colle.",
    voto: 4, consiglio: "Sali in funicolare e scendi a piedi dal sentiero: è un bel giro.", durata: "5 min" },
  { id: "castello", cat: "vedere", nome: "Castello di Lubiana", lat: 46.04900, lng: 14.50860,
    desc: "Fortezza sul colle che domina la città: cortile, mostre, cappella con presepe e la torre panoramica.",
    voto: 5, consiglio: "Sali alla torre al tramonto (verso le 16:15 a gennaio). Mercatino nel cortile fino al 6 gennaio.", durata: "1h30" },
  { id: "citta-vecchia", cat: "vedere", nome: "Città Vecchia (Mestni, Stari e Gornji trg)", lat: 46.04760, lng: 14.50610,
    desc: "Le tre piazze in fila sotto il castello: palazzi barocchi, botteghe, caffè e trattorie.",
    voto: 5, consiglio: "Percorrila tutta fino a Gornji trg, la parte più tranquilla e pittoresca.", durata: "45 min" },
  { id: "calzolai", cat: "vedere", nome: "Ponte dei Calzolai", lat: 46.04910, lng: 14.50480,
    desc: "Piccolo ponte-piazza di Plečnik con colonne, che collega la Città Vecchia alla riva opposta.",
    voto: 3, consiglio: "Ci passi comunque: due minuti per guardarlo bene.", durata: "5 min" },
  { id: "kongresni", cat: "vedere", nome: "Kongresni trg e parco Zvezda", lat: 46.05000, lng: 14.50350,
    desc: "Grande piazza con il parco Zvezda e l'Università; in inverno ospita eventi e luci.",
    voto: 3, consiglio: "Di passaggio tra il centro e la Biblioteca.", durata: "10 min" },
  { id: "nuk", cat: "vedere", nome: "Biblioteca Nazionale (NUK)", lat: 46.04730, lng: 14.50330,
    desc: "Capolavoro di Plečnik: facciata a mattoni e pietra, scalone monumentale in marmo nero.",
    voto: 4, consiglio: "Entra almeno nell'atrio per lo scalone. Maniglie a testa di cavallo sul portone.", durata: "15 min", orari: "Chiusa la domenica" },
  { id: "neboticnik", cat: "vedere", nome: "Nebotičnik (terrazza panoramica)", lat: 46.05250, lng: 14.50300,
    desc: "Il primo grattacielo della città (1933), con un bar-terrazza all'ultimo piano.",
    voto: 4, consiglio: "Un caffè o un aperitivo lassù: vista sui tetti e sul castello quasi gratis.", durata: "45 min" },
  { id: "tivoli", cat: "vedere", nome: "Parco Tivoli", lat: 46.05440, lng: 14.49730,
    desc: "Il grande parco cittadino con la passeggiata Jakopič (mostre fotografiche all'aperto) e il castello di Tivoli.",
    voto: 3, consiglio: "Bello per una passeggiata la mattina del 6, d'inverno è tranquillo.", durata: "1h" },
  { id: "metelkova", cat: "vedere", nome: "Metelkova", lat: 46.05640, lng: 14.51700,
    desc: "Ex caserma diventata centro culturale alternativo, coperta di murales, mosaici e sculture strane.",
    voto: 4, consiglio: "Di giorno si gira tranquilli e si fanno foto; la sera diventa zona locali.", durata: "30 min" },

  // ---------- MANGIARE ----------
  // keto: 3 = facile, 2 = si può con qualche accortezza, 1 = difficile
  // Tradizionale
  { id: "sokol", cat: "mangiare", tipo: "tradizionale", nome: "Gostilna Sokol", lat: 46.05027, lng: 14.50748, prezzo: "€€", indirizzo: "Ciril-Metodov trg 18",
    desc: "La trattoria tipica più famosa: zuppa di funghi nella pagnotta, kranjska klobasa, gulasch, štruklji.",
    voto: 4, consiglio: "Turistica ma buona e abbondante. Prenota per la sera.", orari: "Tutti i giorni 7–23",
    keto: 2, ketoNota: "Carni alla griglia, klobasa e insalate. Da evitare štruklji, zuppa nella pagnotta, gnocchi e polenta. Chiedi l'insalata al posto delle patate." },
  { id: "ljubljancanka", cat: "mangiare", tipo: "tradizionale", nome: "Slovenska hiša Ljubljančanka", lat: 46.05145, lng: 14.50505, prezzo: "€", indirizzo: "Knafljev prehod 2",
    desc: "Cucina casalinga a prezzi onesti: gulasch, polpettone ripieno, gibanica come dolce.",
    voto: 5, consiglio: "Il miglior rapporto qualità-prezzo del centro. Birra Union nel boccale.", orari: "11–22 (ven–sab 23)",
    keto: 2, ketoNota: "Gulasch senza contorno e carne ripiena col formaggio sono le scelte migliori; niente purè e niente dolci." },
  { id: "druga-violina", cat: "mangiare", tipo: "tradizionale", nome: "Druga Violina", lat: 46.04698, lng: 14.50672, prezzo: "€", indirizzo: "Stari trg 21",
    desc: "Semplice e accogliente in Città Vecchia, con il piatto misto sloveno da dividere in due.",
    voto: 4, consiglio: "Perfetta per un pranzo veloce durante il giro.", orari: "Lun–Sab 8–22",
    keto: 1, ketoNota: "Menù molto basato su patate, gnocchi e pane: per lei poco da scegliere." },
  { id: "julija", cat: "mangiare", tipo: "tradizionale", nome: "Julija", lat: 46.04794, lng: 14.50628, prezzo: "€€", indirizzo: "Stari trg 9",
    desc: "Cucina tradizionale con un tocco moderno, atmosfera calda e romantica.",
    voto: 5, consiglio: "Ottima per una cena a due. Prenota.", orari: "Tutti i giorni 12–22",
    keto: 2, ketoNota: "Carpaccio di manzo e gulasch senza polenta; evita pasta e gibanica." },
  { id: "na-gradu", cat: "mangiare", tipo: "tradizionale", nome: "Gostilna na Gradu", lat: 46.04866, lng: 14.50854, prezzo: "€€€", indirizzo: "Castello di Lubiana",
    desc: "Dentro il castello: piatti sloveni rivisitati e ottima carta dei vini.",
    voto: 4, consiglio: "Più cara, ma comoda se pranzi durante la visita al castello.", orari: "Lun–Sab 12–22, Dom 12–17",
    keto: 2, ketoNota: "Carpaccio di trota, pesce e carni: si trova facilmente qualcosa senza contorni amidacei." },

  // Carne e griglia
  { id: "spajza", cat: "mangiare", tipo: "carne", nome: "Špajza – Sorbara Steak House", lat: 46.04577, lng: 14.50870, prezzo: "€€€", indirizzo: "Gornji trg 28",
    desc: "Casa storica in fondo alla Città Vecchia: bistecche cotte a puntino, tartare, guance di manzo e taglieri di salumi locali.",
    voto: 5, consiglio: "La mia scelta per la cena del 5: romantica, tranquilla e perfetta per la keto. Prenota.", orari: "Lun–Ven 17–23, Sab 12–23, Dom 12–22",
    keto: 3, ketoNota: "Bistecca, tartare e tagliere di salumi: il paradiso keto. Chiedi verdure al posto del purè." },
  { id: "the-restaurant", cat: "mangiare", tipo: "carne", nome: "The Restaurant Ljubljana", lat: 46.04871, lng: 14.50608, prezzo: "€€€", indirizzo: "Mestni trg 15",
    desc: "Elegante, con il camino: carni alla brace e pesce del giorno, oltre 350 vini.",
    voto: 4, consiglio: "Caro, ma la carne alla brace è tra le migliori del centro. Aperto anche a colazione.", orari: "Tutti i giorni 7–24",
    keto: 3, ketoNota: "Filetto o tomahawk alla brace e pesce al forno: facilissimo." },
  { id: "compa", cat: "mangiare", tipo: "carne", nome: "Čompa", lat: 46.05245, lng: 14.51122, prezzo: "€€€", indirizzo: "Trubarjeva cesta 40",
    desc: "Piccola e molto amata: grigliate di carne, carne cruda, prosciutto del Carso. Prezzi un po' alti.",
    voto: 5, consiglio: "Pochi tavoli: senza prenotazione non si entra. Aperto solo la sera.", orari: "Mar–Gio 19–24, Ven–Sab anche 13–16",
    keto: 3, ketoNota: "Carne alla griglia e prosciutto del Carso. Le “čompe” sono patate: quelle saltale." },
  { id: "gaucho", cat: "mangiare", tipo: "carne", nome: "Gaucho by Argentino", lat: 46.04905, lng: 14.50498, prezzo: "€", indirizzo: "Židovska ulica 1",
    desc: "Bistecche e hamburger in stile argentino, informale e conveniente.",
    voto: 4, consiglio: "Per un pranzo veloce di carne spendendo poco. Porzioni non enormi.", orari: "Lun–Sab 11–22, Dom 12–21",
    keto: 3, ketoNota: "Bistecca o hamburger senza pane con insalata." },
  { id: "meat-point", cat: "mangiare", tipo: "carne", nome: "Meat Point", lat: 46.05036, lng: 14.50774, prezzo: "€€", indirizzo: "Ciril-Metodov trg 16",
    desc: "Grill con forno a carbone: la carne arriva su una piastra rovente e la finisci di cuocere al tavolo.",
    voto: 3, consiglio: "Divertente e centrale, ma meno raffinato degli altri.", orari: "Tutti i giorni 12–23:30",
    keto: 3, ketoNota: "Costine e carni alla piastra: attenzione solo alle salse BBQ, che sono zuccherate." },

  // Pesce
  { id: "valvasor", cat: "mangiare", tipo: "pesce", nome: "Valvas'or", lat: 46.04804, lng: 14.50628, prezzo: "€€€", indirizzo: "Stari trg 7",
    desc: "Raffinato in Città Vecchia: branzino in crosta di sale, tonno, menù degustazione di pesce.",
    voto: 5, consiglio: "Per una cena speciale. Prenotazione obbligatoria.", orari: "Lun–Sab 12–22",
    keto: 3, ketoNota: "Branzino in crosta di sale, tonno, tartare: perfetto. Salta la pasta all'astice." },
  { id: "vino-ribe", cat: "mangiare", tipo: "pesce", nome: "Vino & Ribe", lat: 46.04719, lng: 14.50635, prezzo: "€€", indirizzo: "Stari trg 28",
    desc: "Piccolo e moderno: pesce e frutti di mare alla griglia, tagliere misto per due.",
    voto: 4, consiglio: "Il mio pranzo del 5: buono, veloce e a due passi dal castello.", orari: "Tutti i giorni 12–22",
    keto: 3, ketoNota: "Gamberi, calamari e tonno alla griglia con contorno di verdure. Evita fritti e fish & chips." },
  { id: "tatjana", cat: "mangiare", tipo: "pesce", nome: "Taverna Tatjana", lat: 46.04551, lng: 14.50912, prezzo: "€€", indirizzo: "Gornji trg 38",
    desc: "Taverna accogliente in fondo a Gornji trg: pesce fresco, zuppa di pesce e carpaccio di tonno.",
    voto: 4, consiglio: "Atmosfera da osteria marinara. Solo la sera.", orari: "Lun–Sab 17–24",
    keto: 3, ketoNota: "Pesce fresco alla griglia, carpaccio di tonno e capesante: ottimo." },
  { id: "istrski-val", cat: "mangiare", tipo: "pesce", nome: "Istrski Val (al mercato)", lat: 46.05140, lng: 14.51009, prezzo: "€", indirizzo: "Adamič-Lundrovo nabrežje 7",
    desc: "Banco di pesce istriano al mercato centrale: porzioni enormi, fresco e veloce.",
    voto: 4, consiglio: "Perfetto per uno spuntino durante il giro del mercato. Solo a pranzo.", orari: "Lun–Sab 10–16",
    keto: 2, ketoNota: "Qui è quasi tutto fritto: per lei salmone o pesce alla griglia, se c'è." },

  // Cucina d'autore
  { id: "most-rest", cat: "mangiare", tipo: "autore", nome: "Restavracija Most", lat: 46.05207, lng: 14.50865, prezzo: "€€", indirizzo: "Petkovškovo nabrežje 21",
    desc: "Cucina slovena contemporanea sul fiume, di fronte al mercato. Servizio rapido e attento.",
    voto: 5, consiglio: "Il mio pranzo del 6: elegante senza essere carissimo.", orari: "Lun–Sab 11–23, Dom 12–23",
    keto: 3, ketoNota: "Insalata di polpo e gamberi o stinco di agnello: ottimi. Evita risotto e pasta." },
  { id: "jaz", cat: "mangiare", tipo: "autore", nome: "JAZ by Ana Roš", lat: 46.05160, lng: 14.50434, prezzo: "€€€", indirizzo: "Čopova ulica 5a",
    desc: "Il bistrot cittadino della chef stellata di Caporetto: vitello tonnato, Wiener Schnitzel, branzino.",
    voto: 4, consiglio: "Se vi incuriosisce Ana Roš senza spendere da stellato.", orari: "Lun–Sab 12–16, 17–22",
    keto: 2, ketoNota: "Vitello tonnato e branzino sì; la cotoletta è impanata." },
  { id: "landerik", cat: "mangiare", tipo: "autore", nome: "Landerik", lat: 46.04776, lng: 14.50635, prezzo: "€€€", indirizzo: "Stari trg 11",
    desc: "Minimalista, cucina slovena dal produttore alla tavola, ottimi vini e distillati.",
    voto: 4, consiglio: "Tranquillo anche nei giorni pieni. Prenota.", orari: "Lun–Gio e Sab 12–17, 18–22; Ven 12–22",
    keto: 3, ketoNota: "Bistecca e tartare di manzo: facile." },
  { id: "georgie", cat: "mangiare", tipo: "autore", nome: "Georgie bistro", lat: 46.05528, lng: 14.50866, prezzo: "€€€", indirizzo: "Čufarjeva ulica 5",
    desc: "Cucina d'autore tra classici sloveni e bistrot francese, con menù degustazione.",
    voto: 5, consiglio: "Uno dei migliori della città. Un po' fuori dal centro storico (10 min a piedi).", orari: "Lun 12–16, Mar–Ven 12–22, Sab 15–22",
    keto: 2, ketoNota: "Guance di manzo e anatra frollata sono adatte; nel menù degustazione chiedi di togliere i passaggi con amidi." },

  // Colazione e brunch
  { id: "ek-bistro", cat: "mangiare", tipo: "colazione", nome: "EK Bistro", lat: 46.05189, lng: 14.51387, prezzo: "€", indirizzo: "Petkovškovo nabrežje 65",
    desc: "Colazioni sul fiume: omelette, uova con i ciccioli, eggs benedict col prosciutto sloveno.",
    voto: 5, consiglio: "La mia colazione del 6: ottima e con tanta scelta salata.", orari: "Lun–Sab 8–17, Dom 8–15",
    keto: 3, ketoNota: "Omelette con caprino e spinaci o uova con ciccioli: perfette senza pane." },
  { id: "eggs-tales", cat: "mangiare", tipo: "colazione", nome: "Eggs & Tales", lat: 46.05072, lng: 14.51191, prezzo: "€", indirizzo: "Poljanska cesta 5",
    desc: "Diner anni '70 tutto dedicato alle uova, con vinili e cartoline. Proprietari simpaticissimi.",
    voto: 5, consiglio: "Il più divertente per colazione; nel weekend c'è la fila.", orari: "Lun–Ven 7–16, Sab–Dom 8–15",
    keto: 3, ketoNota: "Piatti a base di uova: chiedi senza pane o pancake." },
  { id: "petit-cafe", cat: "mangiare", tipo: "colazione", nome: "Le Petit Café", lat: 46.04724, lng: 14.50237, prezzo: "€", indirizzo: "Trg francoske revolucije 4",
    desc: "Bistrot francese elegante con giardino, croissant appena sfornati ed eggs benedict.",
    voto: 4, consiglio: "Atmosfera romantica, vicino alla Biblioteca Nazionale.", orari: "Lun–Sab 7:30–23, Dom 7:30–18",
    keto: 2, ketoNota: "Uova e omelette sì, croissant e croque monsieur no." },

  // ---------- BERE ----------
  // Vino
  { id: "suklje", cat: "bere", tipo: "vino", nome: "Wine Bar Šuklje", lat: 46.04697, lng: 14.50516, prezzo: "€€", indirizzo: "Breg 10",
    desc: "Wine bar elegante sul fiume: oltre 300 etichette, degustazioni con stuzzichini, ostriche e taglieri.",
    voto: 5, consiglio: "Il posto giusto per la serata del 5 dopo cena.", orari: "Lun–Gio 9–23, Ven–Sab 9–24, Dom 9–22",
    keto: 3, ketoNota: "Vino secco con tagliere di formaggi, salumi od ostriche: perfetto." },
  { id: "grajska-vinoteka", cat: "bere", tipo: "vino", nome: "Grajska Vinoteka", lat: 46.04884, lng: 14.50809, prezzo: "€€", indirizzo: "Castello di Lubiana",
    desc: "Enoteca nel castello con soli vini sloveni delle tre regioni e terrazza panoramica sul bastione.",
    voto: 4, consiglio: "Un calice al tramonto dopo la torre: vista fino alle Alpi.", orari: "Tutti i giorni 10–22",
    keto: 3, ketoNota: "Vino secco e tagliere di salumi." },
  { id: "most-vino", cat: "bere", tipo: "vino", nome: "Vinski bar Most", lat: 46.05207, lng: 14.50871, prezzo: "€€", indirizzo: "Petkovškovo nabrežje 23",
    desc: "Wine bar accogliente sul lungofiume, accanto al ristorante Most.",
    voto: 4, consiglio: "Tranquillo, comodo per un bicchiere in pieno centro.", orari: "Tutti i giorni 8–24",
    keto: 3, ketoNota: "Vino secco: ok con moderazione." },
  { id: "kozelj", cat: "bere", tipo: "vino", nome: "Koželj Wines", lat: 46.05092, lng: 14.50759, prezzo: "€€", indirizzo: "Pogačarjev trg 2",
    desc: "Enoteca e wine bar con oltre mille etichette e consulenti esperti, accanto al mercato.",
    voto: 4, consiglio: "Ottima anche per comprare una bottiglia da portare a casa.", orari: "Tutti i giorni 10–22 (Ven–Sab 23)",
    keto: 3, ketoNota: "Vino secco o distillati lisci." },

  // Cocktail
  { id: "kolibri", cat: "bere", tipo: "cocktail", nome: "Kolibri Cocktail Bar", lat: 46.04854, lng: 14.50452, prezzo: "€€", indirizzo: "Židovska steza 2",
    desc: "Speakeasy in stile antica farmacia: tinture, amari e cocktail ispirati alle vecchie ricette locali.",
    voto: 5, consiglio: "Il cocktail bar più particolare della città; i barman ti fanno il drink su misura.", orari: "Tutti i giorni dalle 18",
    keto: 2, ketoNota: "Chiedi un drink su misura senza sciroppi né succhi: distillato con soda e agrumi." },
  { id: "silk-fizz", cat: "bere", tipo: "cocktail", nome: "Silk and Fizz", lat: 46.04942, lng: 14.50611, prezzo: "€€", indirizzo: "Krojaška ulica 3",
    desc: "Cocktail bar di quartiere piccolo e accogliente, con cocktail creativi.",
    voto: 5, consiglio: "Non prende prenotazioni: vai presto. Chiuso il lunedì.", orari: "Mar–Dom 17–24",
    keto: 1, ketoNota: "Cocktail per lo più dolci: per lei meglio un distillato con soda." },
  { id: "dvorni", cat: "bere", tipo: "cocktail", nome: "Dvorni Bar", lat: 46.04906, lng: 14.50489, prezzo: "€€", indirizzo: "Dvorni trg 2",
    desc: "Wine e tapas bar sul fiume, con cocktail e a volte musica dal vivo.",
    voto: 4, consiglio: "Va bene sia per un calice sia per un cocktail con qualche tapas.", orari: "Lun–Mer 10–24, Gio–Sab 10–00:30",
    keto: 3, ketoNota: "Vino e tapas di salumi o formaggi: facile." },

  // Birra
  { id: "sir-william", cat: "bere", tipo: "birra", nome: "Sir William's Pub", lat: 46.05436, lng: 14.50739, prezzo: "€", indirizzo: "Tavčarjeva ulica 8a",
    desc: "Pub accogliente con tante birre artigianali slovene alla spina.",
    voto: 5, consiglio: "Prendi il flight di assaggi per provarne diverse.", orari: "Lun–Ven 8–1, Sab–Dom 17–1",
    keto: 1, ketoNota: "La birra non è keto: lei può prendere vino o un distillato liscio." },
  { id: "lajbah", cat: "bere", tipo: "birra", nome: "Pub Lajbah", lat: 46.04420, lng: 14.50670, prezzo: "€", indirizzo: "Grudnovo nabrežje 15",
    desc: "Sul lungofiume, solo birre artigianali slovene, atmosfera rilassata.",
    voto: 4, consiglio: "Un po' fuori dal giro, ottimo per l'ultima birra della serata.", orari: "Lun–Ven 12–24, Sab 16–24",
    keto: 1, ketoNota: "Birra no; meglio vino secco o distillato liscio." },

  // ---------- DORMIRE ----------
  { id: "city-hotel", cat: "dormire", nome: "City Hotel Ljubljana", lat: 46.05379, lng: 14.50809, prezzo: "€€", indirizzo: "Dalmatinova ulica 15",
    desc: "Centrale, con garage sotterraneo a pagamento (circa 20 €/notte).",
    voto: 5, consiglio: "Il più comodo arrivando in auto: tutto il resto a piedi." },
  { id: "union", cat: "dormire", nome: "Grand Hotel Union", lat: 46.05272, lng: 14.50633, prezzo: "€€€", indirizzo: "Miklošičeva cesta 1",
    desc: "4 stelle liberty a due passi da Prešernov trg, piscina interna, garage.",
    voto: 4, consiglio: "Bello e storico; il garage a volte è pieno." },
  { id: "allegro", cat: "dormire", nome: "Allegro Hotel", lat: 46.04658, lng: 14.50746, prezzo: "€€", indirizzo: "Gornji trg 6",
    desc: "Piccolo hotel di carattere sotto il castello, colazione in una cantina a volta.",
    voto: 4, consiglio: "Il più romantico, ma senza parcheggio proprio." },
  { id: "bb-park", cat: "dormire", nome: "B&B Hotel Ljubljana Park", lat: 46.05356, lng: 14.51483, prezzo: "€", indirizzo: "Tabor 9",
    desc: "Economico e pratico, a piedi dal Ponte dei Draghi.",
    voto: 3, consiglio: "Solo 7 posti auto: chiedi quando prenoti." },
  { id: "ahotel", cat: "dormire", nome: "Ahotel Ljubljana", lat: 46.03022, lng: 14.49175, prezzo: "€", indirizzo: "Cesta dveh cesarjev 34d",
    desc: "Fuori centro (30 min a piedi), parcheggio gratuito e ottima colazione.",
    voto: 4, consiglio: "Conveniente se non ti pesa prendere l'auto o il bus." },

  // ---------- UTILE ----------
  { id: "park-kongresni", cat: "utile", nome: "Garage Kongresni trg", lat: 46.05020, lng: 14.50400,
    desc: "Parcheggio sotterraneo in pieno centro, sotto la piazza.",
    voto: 4, consiglio: "Il più comodo per il centro storico se l'hotel non ha garage." },
];

// Programma del viaggio: "luogo" collega la tappa a un posto della lista.
const PROGRAMMA = [
  { giorno: "Martedì 5 gennaio", tappe: [
    { ora: "Mattina", testo: "Arrivo e parcheggio", luogo: "park-kongresni" },
    { ora: "11:00", testo: "Prešernov trg e Triplo Ponte", luogo: "presernov" },
    { ora: "11:30", testo: "Mercato centrale e Ponte dei Draghi", luogo: "mercato" },
    { ora: "13:00", testo: "Pranzo di pesce in Città Vecchia", luogo: "vino-ribe" },
    { ora: "15:00", testo: "Castello di Lubiana (funicolare)", luogo: "castello" },
    { ora: "16:15", testo: "Torre del castello al tramonto", luogo: "castello" },
    { ora: "17:30", testo: "Passeggiata tra le luminarie", luogo: "citta-vecchia" },
    { ora: "19:30", testo: "Cena (bistecca)", luogo: "spajza" },
    { ora: "21:45", testo: "Un calice al wine bar", luogo: "suklje" },
  ]},
  { giorno: "Mercoledì 6 gennaio", tappe: [
    { ora: "9:00", testo: "Colazione sul fiume", luogo: "ek-bistro" },
    { ora: "10:00", testo: "Parco Tivoli", luogo: "tivoli" },
    { ora: "11:30", testo: "Metelkova", luogo: "metelkova" },
    { ora: "13:00", testo: "Pranzo sul fiume", luogo: "most-rest" },
    { ora: "15:00", testo: "Rientro verso Cividale" },
  ]},
];
