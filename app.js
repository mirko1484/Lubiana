/* Lubiana vicino a me – logica dell'app */
(() => {
  "use strict";

  // ---------- stato ----------
  const CENTRO = { lat: 46.05142, lng: 14.50614, nome: "Prešernov trg" };
  const VICINO_M = 70;            // soglia per l'avviso "sei vicino a…"
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const state = {
    me: null, accuracy: null,
    hotel: store.get("hotel", null),
    origin: store.get("origin", "me"),
    cat: "tutti",
    tipo: null,
    keto: store.get("keto", false),
    visti: new Set(store.get("visti", [])),
    avvisati: new Set(),
    picking: false,
  };
  const byId = Object.fromEntries(LUOGHI.map(l => [l.id, l]));
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

  // ---------- geometria ----------
  function distanza(a, b) {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    const h = Math.sin(dLat/2)**2 + Math.cos(a.lat*r) * Math.cos(b.lat*r) * Math.sin(dLng/2)**2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function direzione(a, b) {
    const r = Math.PI / 180;
    const y = Math.sin((b.lng-a.lng)*r) * Math.cos(b.lat*r);
    const x = Math.cos(a.lat*r)*Math.sin(b.lat*r) - Math.sin(a.lat*r)*Math.cos(b.lat*r)*Math.cos((b.lng-a.lng)*r);
    return (Math.atan2(y, x) / r + 360) % 360;
  }
  const PUNTI = ["N","NE","E","SE","S","SO","O","NO"];
  const cardinale = g => PUNTI[Math.round(g / 45) % 8];
  const fmtDist = m => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0).replace(".", ",")} km`;
  // a piedi: ~4,8 km/h, con un 25% in più perché le strade non sono in linea d'aria
  const fmtTempo = m => { const min = Math.max(1, Math.round(m * 1.25 / 80)); return min < 60 ? `${min} min` : `${Math.floor(min/60)}h ${String(min%60).padStart(2,"0")}`; };
  const stelle = n => "★".repeat(n) + "☆".repeat(5 - n);

  // da dove calcolo le distanze
  function origine() {
    if (state.origin === "hotel" && state.hotel) return { ...state.hotel, tipo: "hotel" };
    if (state.me) return { ...state.me, tipo: "me" };
    if (state.hotel) return { ...state.hotel, tipo: "hotel-fallback" };
    return { ...CENTRO, tipo: "centro" };
  }

  // ---------- link esterni ----------
  const linkNaviga = l => `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}&travelmode=walking`;
  const linkMappa  = l => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.nome + ", Ljubljana")}`;

  // ---------- stato in alto ----------
  function aggiornaStatus(msg) {
    const o = origine();
    let t;
    if (msg) t = msg;
    else if (o.tipo === "me") t = `📍 Distanze da te · precisione ±${Math.round(state.accuracy || 0)} m`;
    else if (o.tipo === "hotel") t = `🛏️ Distanze dall'albergo: ${state.hotel.nome}`;
    else if (o.tipo === "hotel-fallback") t = `GPS non disponibile · distanze dall'albergo: ${state.hotel.nome}`;
    else t = "GPS non disponibile · distanze da Prešernov trg";
    $("#status").textContent = t;
    document.querySelectorAll(".seg button").forEach(b => b.classList.toggle("active", b.dataset.origin === state.origin));
  }

  // ---------- lista ----------
  function renderChips() {
    const cats = [["tutti", "Tutti", "✨"], ...Object.entries(CATEGORIE).map(([k, c]) => [k, c.nome, c.icona])];
    let html = `<div class="chips-row">` + cats.map(([k, n, i]) =>
      `<button class="chip ${state.cat === k ? "active" : ""}" data-cat="${k}">${i} ${n}</button>`).join("")
      + `<button class="chip keto ${state.keto ? "active" : ""}" data-keto="1">🥑 Keto ok</button></div>`;
    const tipi = TIPI[state.cat];
    if (tipi) {
      html += `<div class="chips-row sub">` +
        `<button class="chip small ${!state.tipo ? "active" : ""}" data-tipo="">Tutti</button>` +
        Object.entries(tipi).map(([k, t]) =>
          `<button class="chip small ${state.tipo === k ? "active" : ""}" data-tipo="${k}">${t.icona} ${t.nome}</button>`).join("") + `</div>`;
    }
    $("#chips").innerHTML = html;
  }

  const tipoDi = l => (l.tipo && TIPI[l.cat]) ? TIPI[l.cat][l.tipo] : null;
  const ketoBadge = l => l.keto ? `<span class="kb" style="color:${KETO[l.keto].colore}" title="${KETO[l.keto].nome}">🥑${"●".repeat(l.keto)}${"○".repeat(3 - l.keto)}</span>` : "";
  function cardFrasi() {
    return `<details class="card pad frasi"><summary>🥑 Frasi utili al ristorante (sloveno)</summary>${FRASI_KETO.map(([it, sl]) =>
      `<div class="frase"><span>${esc(it)}</span><b>${esc(sl)}</b></div>`).join("")}</details>`;
  }

  function renderLista() {
    const o = origine();
    let lista = LUOGHI.filter(l => state.cat === "tutti" || l.cat === state.cat)
      .filter(l => !state.tipo || l.tipo === state.tipo)
      .filter(l => !state.keto || !l.keto || l.keto >= 2)
      .map(l => ({ l, d: distanza(o, l), g: direzione(o, l) }))
      .sort((a, b) => (state.visti.has(a.l.id) - state.visti.has(b.l.id)) || a.d - b.d);

    const testa = state.keto ? cardFrasi() : "";
    if (!lista.length) { $("#lista").innerHTML = testa + `<p class="hint" style="text-align:center">Nessun posto con questi filtri.</p>`; return; }
    $("#lista").innerHTML = testa + lista.map(({ l, d, g }, i) => {
      const c = CATEGORIE[l.cat];
      const visto = state.visti.has(l.id);
      const sez = visto && (i === 0 || !state.visti.has(lista[i-1].l.id)) ? `<div class="sezione">Già visti</div>` : "";
      return `${sez}<button class="item ${visto ? "visto" : ""} ${d < VICINO_M && o.tipo === "me" ? "vicinissimo" : ""}" data-id="${l.id}">
        <div class="ico" style="background:${c.colore}1f">${tipoDi(l)?.icona || c.icona}</div>
        <div class="body">
          <div class="nome">${esc(l.nome)}</div>
          <div class="meta"><span class="stars">${stelle(l.voto)}</span>${tipoDi(l) ? " · " + tipoDi(l).nome : ""}${l.prezzo ? " · " + l.prezzo : ""}${l.durata ? " · ⏱ " + l.durata : ""} ${ketoBadge(l)}</div>
          <div class="desc">${esc(l.desc)}</div>
        </div>
        <div class="dist"><b>${fmtDist(d)}</b><small>🚶 ${fmtTempo(d)}</small>
          <small><span class="arrow" style="transform:rotate(${g}deg)">↑</span> ${cardinale(g)}</small></div>
      </button>`;
    }).join("");
  }

  // ---------- scheda dettaglio ----------
  function apriScheda(id) {
    const l = byId[id]; if (!l) return;
    const c = CATEGORIE[l.cat];
    const righe = [];
    if (state.me) { const d = distanza(state.me, l); righe.push(["Da te", `${fmtDist(d)} · 🚶 ${fmtTempo(d)}`]); }
    if (state.hotel && state.hotel.id !== l.id) { const d = distanza(state.hotel, l); righe.push(["Dall'albergo", `${fmtDist(d)} · 🚶 ${fmtTempo(d)}`]); }
    if (l.indirizzo) righe.push(["Indirizzo", esc(l.indirizzo)]);
    if (l.orari) righe.push(["Orari", esc(l.orari)]);
    if (l.prezzo) righe.push(["Prezzo", l.prezzo]);
    if (l.durata) righe.push(["Tempo", "circa " + l.durata]);
    const visto = state.visti.has(l.id);
    const eHotel = state.hotel && state.hotel.id === l.id;

    $("#sheet").innerHTML = `<div class="grip"></div>
      <h2>${tipoDi(l)?.icona || c.icona} ${esc(l.nome)}</h2>
      <div class="cat">${c.nome}${tipoDi(l) ? " · " + tipoDi(l).icona + " " + tipoDi(l).nome : ""} · <span class="stars">${stelle(l.voto)}</span></div>
      <p>${esc(l.desc)}</p>
      ${l.consiglio ? `<div class="consiglio"><b>Il mio consiglio</b>${esc(l.consiglio)}</div>` : ""}
      ${l.keto ? `<div class="consiglio" style="border-left-color:${KETO[l.keto].colore}"><b style="color:${KETO[l.keto].colore}">🥑 Per Laura · ${KETO[l.keto].nome}</b>${esc(l.ketoNota || "")}</div>` : ""}
      <dl class="info">${righe.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
      <div class="azioni">
        <a class="btn primary span2" style="text-align:center;text-decoration:none" href="${linkNaviga(l)}" target="_blank" rel="noopener">🚶 Portami lì</a>
        <a class="btn" style="text-align:center;text-decoration:none" href="${linkMappa(l)}" target="_blank" rel="noopener">Google Maps</a>
        <button class="btn" data-act="mappa" data-id="${l.id}">🗺️ Sulla mappa</button>
        <button class="btn span2" data-act="visto" data-id="${l.id}">${visto ? "↩︎ Togli da “già visti”" : "✓ Segna come visto"}</button>
        ${l.cat === "dormire" ? `<button class="btn span2" data-act="hotel" data-id="${l.id}">${eHotel ? "✓ È il tuo albergo" : "🛏️ Imposta come mio albergo"}</button>` : ""}
      </div>`;
    $("#toast").classList.add("hidden");
    $("#sheet").classList.remove("hidden");
    $("#sheet-bg").classList.remove("hidden");
  }
  function chiudiScheda() { $("#sheet").classList.add("hidden"); $("#sheet-bg").classList.add("hidden"); }

  $("#sheet").addEventListener("click", e => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const l = byId[b.dataset.id];
    if (b.dataset.act === "visto") {
      state.visti.has(l.id) ? state.visti.delete(l.id) : state.visti.add(l.id);
      store.set("visti", [...state.visti]);
      tutto(); apriScheda(l.id);
    } else if (b.dataset.act === "mappa") {
      chiudiScheda(); vai("mappa");
      setTimeout(() => { if (map) map.setView([l.lat, l.lng], 17); markers[l.id]?.openPopup(); }, 80);
    } else if (b.dataset.act === "hotel") {
      impostaHotel({ id: l.id, nome: l.nome, lat: l.lat, lng: l.lng });
      apriScheda(l.id);
    }
  });
  $("#sheet-bg").addEventListener("click", chiudiScheda);

  // ---------- mappa ----------
  let map, meMarker, meCircle, hotelMarker;
  const markers = {};
  function initMappa() {
    if (typeof L === "undefined") {
      $("#map").innerHTML = '<p style="padding:20px;color:var(--muted)">Mappa non disponibile senza connessione. Lista e distanze funzionano lo stesso.</p>';
      return;
    }
    map = L.map("map", { zoomControl: false }).setView([CENTRO.lat, CENTRO.lng], 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: "© OpenStreetMap",
    }).addTo(map);
    L.control.zoom({ position: "topright" }).addTo(map);
    LUOGHI.forEach(l => {
      const c = CATEGORIE[l.cat];
      markers[l.id] = L.marker([l.lat, l.lng], { icon: iconaPin(c, state.visti.has(l.id), tipoDi(l)?.icona) })
        .addTo(map)
        .bindPopup(`<b>${esc(l.nome)}</b><br><span class="stars">${stelle(l.voto)}</span> ${ketoBadge(l)}<br><button data-open="${l.id}">Dettagli</button>`);
    });
    map.on("popupopen", e => {
      const b = e.popup.getElement().querySelector("button[data-open]");
      if (b) b.onclick = () => apriScheda(b.dataset.open);
    });
    map.on("click", e => {
      if (!state.picking) return;
      const nome = $("#hotel-name").value.trim() || "Il mio albergo";
      impostaHotel({ id: null, nome, lat: e.latlng.lat, lng: e.latlng.lng });
      fineScelta(); toast(`🛏️ Albergo salvato: ${esc(nome)}`);
    });
    disegnaHotel();
  }
  function iconaPin(c, visto, ic) {
    return L.divIcon({ className: "", iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -30],
      html: `<div class="pin ${visto ? "visto" : ""}" style="background:${c.colore}"><span>${ic || c.icona}</span></div>` });
  }
  function aggiornaPin() { LUOGHI.forEach(l => markers[l.id]?.setIcon(iconaPin(CATEGORIE[l.cat], state.visti.has(l.id), tipoDi(l)?.icona))); }
  function disegnaMe() {
    if (!map || !state.me) return;
    const ll = [state.me.lat, state.me.lng];
    if (!meMarker) {
      meMarker = L.marker(ll, { icon: L.divIcon({ className: "", iconSize: [18, 18], html: '<div class="me-dot"></div>' }), zIndexOffset: 1000 }).addTo(map);
      meCircle = L.circle(ll, { radius: state.accuracy || 20, color: "#2F80ED", weight: 1, fillOpacity: .08 }).addTo(map);
    } else { meMarker.setLatLng(ll); meCircle.setLatLng(ll).setRadius(state.accuracy || 20); }
  }
  function disegnaHotel() {
    if (!map) return;
    if (hotelMarker) { map.removeLayer(hotelMarker); hotelMarker = null; }
    if (!state.hotel) return;
    hotelMarker = L.marker([state.hotel.lat, state.hotel.lng], { zIndexOffset: 900,
      icon: L.divIcon({ className: "", iconSize: [38, 38], iconAnchor: [19, 38],
        html: `<div class="pin" style="background:#7048E8;width:38px;height:38px;border-width:3px"><span style="font-size:18px">🏠</span></div>` }) })
      .addTo(map).bindPopup(`<b>Il tuo albergo</b><br>${esc(state.hotel.nome)}`);
  }
  $("#btn-center").addEventListener("click", () => {
    if (state.me && map) map.setView([state.me.lat, state.me.lng], 17);
    else toast("Posizione GPS non ancora disponibile");
  });

  // ---------- programma ----------
  function renderProgramma() {
    const o = origine();
    $("#programma").innerHTML = PROGRAMMA.map(g => `<div class="giorno"><h2>${g.giorno}</h2>${
      g.tappe.map(t => {
        const l = t.luogo && byId[t.luogo];
        const sub = l ? `${tipoDi(l)?.icona || CATEGORIE[l.cat].icona} ${esc(l.nome)} · ${fmtDist(distanza(o, l))}` : "";
        return `<button class="tappa" ${l ? `data-id="${l.id}"` : "disabled"}>
          <div class="ora">${t.ora}</div><div class="t">${esc(t.testo)}${sub ? `<small>${sub}</small>` : ""}</div></button>`;
      }).join("")}</div>`).join("");
  }

  // ---------- albergo ----------
  function impostaHotel(h) {
    state.hotel = h; store.set("hotel", h);
    if (h && state.origin !== "hotel" && !state.me) state.origin = "hotel";
    disegnaHotel(); tutto();
  }
  function renderHotel() {
    const h = state.hotel;
    $("#hotel-current").innerHTML = h
      ? `<b>🛏️ ${esc(h.nome)}</b><div class="hint">${h.lat.toFixed(5)}, ${h.lng.toFixed(5)}${state.me ? " · da te: " + fmtDist(distanza(state.me, h)) : ""}</div>
         <div class="row2"><a class="btn full" style="text-align:center;text-decoration:none" href="${linkNaviga(h)}" target="_blank" rel="noopener">🚶 Torna in albergo</a>
         <button class="btn full" id="hotel-remove">Rimuovi</button></div>`
      : `<span class="vuoto">Nessun albergo impostato. Sceglilo qui sotto: poi in alto potrai vedere le distanze anche da lì.</span>`;
    const rm = $("#hotel-remove");
    if (rm) rm.onclick = () => { impostaHotel(null); if (state.origin === "hotel") cambiaOrigine("me"); };
    const sel = $("#hotel-select");
    if (!sel.options.length) {
      sel.innerHTML = LUOGHI.filter(l => l.cat === "dormire").map(l => `<option value="${l.id}">${esc(l.nome)}</option>`).join("");
    }
  }
  // accetta "46.05, 14.50", link con @46.05,14.50 o !3d46.05!4d14.50, oppure ?q=46.05,14.50
  function leggiCoordinate(t) {
    t = decodeURIComponent(t || "");
    let m = t.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/) || t.match(/@(-?\d+\.\d+),\s*(-?\d+\.\d+)/)
         || t.match(/(-?\d{1,2}\.\d{3,})\s*[,;\s]\s*(-?\d{1,3}\.\d{3,})/);
    if (!m) return null;
    const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
    return (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) ? { lat, lng } : null;
  }
  $("#hotel-from-list").onclick = () => {
    const l = byId[$("#hotel-select").value];
    impostaHotel({ id: l.id, nome: l.nome, lat: l.lat, lng: l.lng });
    msgHotel(`Salvato: ${l.nome}`);
  };
  $("#hotel-from-text").onclick = () => {
    const c = leggiCoordinate($("#hotel-coords").value);
    if (!c) return msgHotel("Non trovo coordinate valide. Incolla tipo: 46.0514, 14.5061");
    if (distanza(c, CENTRO) > 50000) return msgHotel("Queste coordinate sono a più di 50 km da Lubiana: controllale.");
    const nome = $("#hotel-name").value.trim() || "Il mio albergo";
    impostaHotel({ id: null, nome, ...c });
    msgHotel(`Salvato: ${nome}`);
  };
  $("#hotel-from-gps").onclick = () => {
    if (!state.me) return msgHotel("Posizione GPS non ancora disponibile.");
    const nome = $("#hotel-name").value.trim() || "Il mio albergo";
    impostaHotel({ id: null, nome, lat: state.me.lat, lng: state.me.lng });
    msgHotel(`Salvato sulla tua posizione attuale: ${nome}`);
  };
  $("#hotel-from-map").onclick = () => { state.picking = true; $("#pick-banner").classList.remove("hidden"); vai("mappa"); };
  $("#pick-cancel").onclick = fineScelta;
  function fineScelta() { state.picking = false; $("#pick-banner").classList.add("hidden"); }
  function msgHotel(t) { $("#hotel-msg").textContent = t; }
  $("#reset-visti").onclick = () => { state.visti.clear(); store.set("visti", []); tutto(); toast("Lista dei posti visti azzerata"); };

  // ---------- origine Io / Albergo ----------
  function cambiaOrigine(o) {
    if (o === "hotel" && !state.hotel) { toast("Prima imposta il tuo albergo"); vai("albergo"); return; }
    state.origin = o; store.set("origin", o); tutto();
  }
  document.querySelectorAll(".seg button").forEach(b => b.onclick = () => cambiaOrigine(b.dataset.origin));

  // ---------- navigazione tab ----------
  function vai(v) {
    document.querySelectorAll(".view").forEach(s => s.classList.toggle("active", s.id === "view-" + v));
    document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("active", b.dataset.view === v));
    if (v === "mappa" && map) setTimeout(() => map.invalidateSize(), 30);
  }
  document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => vai(b.dataset.view));
  $("#chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    if (b.dataset.keto) { state.keto = !state.keto; store.set("keto", state.keto); }
    else if (b.dataset.tipo !== undefined) state.tipo = b.dataset.tipo || null;
    else { state.cat = b.dataset.cat; state.tipo = null; }
    renderChips(); renderLista();
  });
  $("#lista").addEventListener("click", e => { const b = e.target.closest(".item"); if (b) apriScheda(b.dataset.id); });
  $("#programma").addEventListener("click", e => { const b = e.target.closest(".tappa[data-id]"); if (b) apriScheda(b.dataset.id); });

  // ---------- avviso di vicinanza ----------
  let toastTimer;
  function toast(html, idApri) {
    const t = $("#toast");
    t.innerHTML = `<span>${html}</span>${idApri ? `<button data-id="${idApri}">Vedi</button>` : ""}`;
    t.classList.remove("hidden");
    const b = t.querySelector("button"); if (b) b.onclick = () => { t.classList.add("hidden"); apriScheda(idApri); };
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hidden"), 7000);
  }
  function controllaVicini() {
    if (!state.me) return;
    for (const l of LUOGHI) {
      if (l.cat === "dormire" || l.cat === "utile" || state.visti.has(l.id) || state.avvisati.has(l.id)) continue;
      if (distanza(state.me, l) < VICINO_M) {
        state.avvisati.add(l.id);
        toast(`${CATEGORIE[l.cat].icona} Sei vicino a <b>${esc(l.nome)}</b>`, l.id);
        if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
        break;
      }
    }
  }

  // ---------- GPS ----------
  function avviaGPS() {
    if (!("geolocation" in navigator)) { aggiornaStatus(); return; }
    let primo = true;
    navigator.geolocation.watchPosition(p => {
      state.me = { lat: p.coords.latitude, lng: p.coords.longitude };
      state.accuracy = p.coords.accuracy;
      disegnaMe(); tutto(); controllaVicini();
      if (primo && map && distanza(state.me, CENTRO) < 15000) map.setView([state.me.lat, state.me.lng], 16);
      primo = false;
    }, err => {
      const msg = err.code === 1 ? "Permesso posizione negato: attivalo nelle impostazioni del browser" : "GPS non disponibile al momento";
      tutto(); aggiornaStatus(msg + (state.hotel ? " · distanze dall'albergo" : " · distanze da Prešernov trg"));
    }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
  }

  // ---------- render complessivo (con un piccolo freno per non ridisegnare troppo spesso) ----------
  let raf;
  function tutto() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { aggiornaStatus(); renderLista(); renderProgramma(); renderHotel(); aggiornaPin(); });
  }

  // ---------- avvio ----------
  renderChips();
  initMappa();
  tutto();
  avviaGPS();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
