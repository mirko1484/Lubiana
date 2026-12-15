// Dati dell'app: luoghi, categorie e programma.
// Per aggiungere un posto basta copiare un blocco e cambiare i campi.
// voto = valutazione personale da 1 a 5.

const CATEGORIE = {
  vedere:   { nome: "Da vedere", icona: "🏛️", colore: "#1F6FEB" },
  mangiare: { nome: "Mangiare",  icona: "🍽️", colore: "#D9480F" },
  birra:    { nome: "Birra",     icona: "🍺", colore: "#C99A06" },
  dormire:  { nome: "Dormire",   icona: "🛏️", colore: "#7048E8" },
  utile:    { nome: "Utile",     icona: "🅿️", colore: "#2B8A3E" },
};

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
  { id: "sokol", cat: "mangiare", nome: "Gostilna Sokol", lat: 46.05027, lng: 14.50748, prezzo: "€€", indirizzo: "Ciril-Metodov trg 18",
    desc: "La trattoria tipica più famosa: zuppa di funghi nella pagnotta, kranjska klobasa, gulasch, štruklji.",
    voto: 4, consiglio: "Turistica ma buona e abbondante. Prenota per la sera.", orari: "Tutti i giorni 7–23" },
  { id: "ljubljancanka", cat: "mangiare", nome: "Slovenska hiša Ljubljančanka", lat: 46.05145, lng: 14.50505, prezzo: "€", indirizzo: "Knafljev prehod 2",
    desc: "Cucina casalinga a prezzi onesti: gulasch, polpettone ripieno, gibanica come dolce.",
    voto: 5, consiglio: "Il miglior rapporto qualità-prezzo del centro. Birra Union nel boccale.", orari: "11–22 (ven–sab 23)" },
  { id: "druga-violina", cat: "mangiare", nome: "Druga Violina", lat: 46.04698, lng: 14.50672, prezzo: "€", indirizzo: "Stari trg 21",
    desc: "Semplice e accogliente in Città Vecchia, con il piatto misto sloveno da dividere in due.",
    voto: 4, consiglio: "Perfetta per un pranzo veloce durante il giro.", orari: "Lun–Sab 8–22" },
  { id: "julija", cat: "mangiare", nome: "Julija", lat: 46.04794, lng: 14.50628, prezzo: "€€", indirizzo: "Stari trg 9",
    desc: "Cucina tradizionale con un tocco moderno, atmosfera calda e romantica.",
    voto: 5, consiglio: "La mia scelta per la cena del 5. Prenota.", orari: "Tutti i giorni 12–22" },
  { id: "na-gradu", cat: "mangiare", nome: "Gostilna na Gradu", lat: 46.04866, lng: 14.50854, prezzo: "€€€", indirizzo: "Castello di Lubiana",
    desc: "Dentro il castello: piatti sloveni rivisitati e ottima carta dei vini.",
    voto: 4, consiglio: "Più cara, ma comoda se pranzi durante la visita al castello.", orari: "Lun–Sab 12–22, Dom 12–17" },

  // ---------- BIRRA ----------
  { id: "sir-william", cat: "birra", nome: "Sir William's Pub", lat: 46.05436, lng: 14.50739, prezzo: "€", indirizzo: "Tavčarjeva ulica 8a",
    desc: "Pub accogliente con tante birre artigianali slovene alla spina.",
    voto: 5, consiglio: "Prendi il flight di assaggi per provarne diverse.", orari: "Lun–Ven 8–1, Sab–Dom 17–1" },
  { id: "lajbah", cat: "birra", nome: "Pub Lajbah", lat: 46.04420, lng: 14.50670, prezzo: "€", indirizzo: "Grudnovo nabrežje 15",
    desc: "Sul lungofiume, solo birre artigianali slovene, atmosfera rilassata.",
    voto: 4, consiglio: "Un po' fuori dal giro, ottimo per l'ultima birra della serata.", orari: "Lun–Ven 12–24, Sab 16–24" },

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
    { ora: "13:00", testo: "Pranzo in Città Vecchia", luogo: "druga-violina" },
    { ora: "15:00", testo: "Castello di Lubiana (funicolare)", luogo: "castello" },
    { ora: "16:15", testo: "Torre del castello al tramonto", luogo: "castello" },
    { ora: "17:30", testo: "Passeggiata tra le luminarie", luogo: "citta-vecchia" },
    { ora: "19:30", testo: "Cena", luogo: "julija" },
    { ora: "22:00", testo: "Birra artigianale", luogo: "sir-william" },
  ]},
  { giorno: "Mercoledì 6 gennaio", tappe: [
    { ora: "9:00", testo: "Colazione e caffè sul fiume", luogo: "presernov" },
    { ora: "10:00", testo: "Parco Tivoli", luogo: "tivoli" },
    { ora: "11:30", testo: "Metelkova", luogo: "metelkova" },
    { ora: "13:00", testo: "Pranzo", luogo: "ljubljancanka" },
    { ora: "15:00", testo: "Rientro verso Cividale" },
  ]},
];
