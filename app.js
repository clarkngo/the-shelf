(() => {
  const items = window.FAVORITES || [];
  const CATEGORIES = [
    { key: "all", label: "All" },
    { key: "game", label: "Games" },
    { key: "tv", label: "TV" },
    { key: "movie", label: "Movies" },
    { key: "anime", label: "Anime" }
  ];
  const LABEL = { game: "Game", tv: "TV", movie: "Movie", anime: "Anime" };
  const VIEWS = ["grid", "shelf", "crate"];

  const $ = (id) => document.getElementById(id);
  const chipsEl = $("chips"), stageEl = $("stage"), countEl = $("count");
  const emptyEl = $("empty"), searchEl = $("search"), viewsEl = $("views");
  const dialog = $("detail"), detailBody = $("detail-body");

  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
  };

  let active = "all";
  let current = null;
  let view = VIEWS.includes(store.get("shelf-view")) ? store.get("shelf-view") : "grid";
  const crateAt = {}; // which record is at the front of each crate, by category

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const hasJapanese = (s) => /[぀-ヿ一-龯]/.test(s || "");
  const meta = (i) => `${esc(i.year)}${i.platform ? " · " + esc(i.platform) : ""}`;
  const colorVars = (i) => {
    const [c1, c2] = i.colors || ["#444", "#111"];
    return `--c1:${esc(c1)};--c2:${esc(c2)}`;
  };
  // Small stable number from a string, so each book keeps its own size between visits.
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

  function coverHTML(item, withBadge, lazy = true) {
    const load = lazy ? ' loading="lazy"' : "";
    const img = item.cover
      ? `<img class="fill" src="${esc(item.cover)}" alt="" aria-hidden="true"${load}>
         <img class="art" src="${esc(item.cover)}" alt="${esc(item.title)} cover art"${load}>`
      : "";
    const art = item.cover
      ? ""
      : `<span class="kicker ${hasJapanese(item.kicker) ? "jp" : ""}">${esc(item.kicker)}</span>
         <span class="mark ${hasJapanese(item.mark) ? "jp" : ""}">${esc(item.mark)}</span>`;
    const badge = withBadge ? `<span class="badge">${LABEL[item.category] || ""}</span>` : "";
    const note = item.music ? `<span class="note" title="Has music" aria-hidden="true">♪</span>` : "";
    return `<div class="cover" style="${colorVars(item)}">${img}${badge}${note}${art}</div>`;
  }

  function filtered() {
    const q = searchEl.value.trim().toLowerCase();
    return items.filter((i) =>
      (active === "all" || i.category === active) &&
      (!q || [i.title, i.made_by, i.kicker, i.summary, i.music?.title].join(" ").toLowerCase().includes(q))
    );
  }

  const groups = (list) => CATEGORIES.slice(1)
    .map((c) => ({ ...c, items: list.filter((i) => i.category === c.key) }))
    .filter((g) => g.items.length);

  // ── Grid ──────────────────────────────
  const gridHTML = (list) => `<ul class="grid">${list.map((i) => `
    <li><button class="card" data-id="${esc(i.id)}">
      ${coverHTML(i, active === "all")}
      <h2>${esc(i.title)}</h2>
      <div class="meta">${meta(i)}</div>
    </button></li>`).join("")}</ul>`;

  // ── Shelf (library) ───────────────────
  function spineHTML(i) {
    const h = hash(i.id);
    const w = 40 + (h % 5) * 5;          // 40–60px thick
    const tall = 84 + ((h >>> 3) % 5) * 4; // 84–100% of the shelf
    const label = `${i.title}, ${i.year}${i.music ? ", has music" : ""}`;
    return `<button class="spine" data-id="${esc(i.id)}" data-caption="${esc(i.title)} · ${meta(i)}"
        style="${colorVars(i)};--w:${w}px;--tall:${tall}%" aria-label="${esc(label)}">
      <span class="spine-mark ${hasJapanese(i.mark) ? "jp" : ""}">${esc(i.mark)}</span>
      <span class="spine-title">${esc(i.spine || i.title.split(/[:(]/)[0].trim())}</span>
      <span class="spine-foot">${i.music ? "♪" : esc(String(i.year).slice(0, 4))}</span>
    </button>`;
  }

  const shelfHTML = (list) => `<div class="bookcase">${groups(list).map((g) => `
    <section class="shelf" aria-label="${g.label} shelf">
      <h2 class="shelf-label">${g.label}<span>${g.items.length}</span></h2>
      <div class="shelf-row">
        ${g.items.map(spineHTML).join("")}
        <span class="bookend" aria-hidden="true"></span>
      </div>
      <div class="plank" aria-hidden="true"></div>
      <p class="shelf-caption" aria-hidden="true">
        <span class="hint-mouse">Point at a spine to read it, click to pull it out</span>
        <span class="hint-touch">Swipe along the shelf, tap a book to pull it out</span>
      </p>
    </section>`).join("")}</div>`;

  // ── Crate (record store) ──────────────
  function crateHTML(list) {
    return groups(list).map((g) => {
      const at = Math.min(crateAt[g.key] || 0, g.items.length - 1);
      crateAt[g.key] = at;
      return `
      <section class="crate-wrap" data-group="${g.key}" aria-label="${g.label} crate">
        <div class="crate" tabindex="0" aria-roledescription="record crate"
            aria-label="${g.label} crate. Use the left and right arrow keys to flip, Enter to open.">
          <div class="bin">
            ${g.items.map((i, n) => `
              <button class="sleeve" data-n="${n}" data-id="${esc(i.id)}" tabindex="-1" style="${colorVars(i)}"
                  aria-label="${esc(i.title)}">${coverHTML(i, false, false)}<span class="disc" aria-hidden="true"></span></button>`).join("")}
          </div>
          <div class="crate-front" aria-hidden="true"><span>${g.label}</span></div>
        </div>
        <div class="crate-now">
          <button class="flip" data-flip="-1" aria-label="Previous record">‹</button>
          <div class="now" aria-live="polite"></div>
          <button class="flip" data-flip="1" aria-label="Next record">›</button>
        </div>
        <div class="crate-actions">
          <button class="act" data-act="open">Details</button>
          <button class="act primary" data-act="listen">▶ Listen</button>
        </div>
        <p class="crate-hint">
          <span class="hint-mouse">Click a record behind to jump to it · ← → to flip</span>
          <span class="hint-touch">Swipe sideways to flip · tap the front record to open</span>
        </p>
      </section>`;
    }).join("");
  }

  function layoutCrate(wrap) {
    const key = wrap.dataset.group;
    const sleeves = [...wrap.querySelectorAll(".sleeve")];
    const at = crateAt[key] || 0;
    sleeves.forEach((el, n) => {
      const d = n - at;
      el.style.setProperty("--d", d);
      el.classList.toggle("front", d === 0);
      el.classList.toggle("gone", d < -2 || d > 7);
      el.classList.toggle("flipped", d < 0);
      el.style.zIndex = d < 0 ? 200 + d : 100 - d;
    });
    const i = items.find((x) => x.id === sleeves[at].dataset.id);
    wrap.querySelector(".now").innerHTML =
      `<strong>${esc(i.title)}</strong><span>${meta(i)} · ${at + 1} of ${sleeves.length}</span>`;
    const listen = wrap.querySelector('[data-act="listen"]');
    listen.hidden = !i.music;
    if (i.music) listen.textContent = `▶ Listen: ${i.music.title}`;
    wrap.querySelector('[data-flip="-1"]').disabled = at === 0;
    wrap.querySelector('[data-flip="1"]').disabled = at === sleeves.length - 1;
  }

  function flip(wrap, step, to) {
    const key = wrap.dataset.group;
    const n = wrap.querySelectorAll(".sleeve").length;
    const next = Math.max(0, Math.min(n - 1, to ?? (crateAt[key] || 0) + step));
    if (next === crateAt[key]) return;
    crateAt[key] = next;
    layoutCrate(wrap);
  }

  const frontId = (wrap) => wrap.querySelector(".sleeve.front")?.dataset.id;

  // ── Render ────────────────────────────
  function renderChips() {
    chipsEl.innerHTML = CATEGORIES.map(({ key, label }) => {
      const n = key === "all" ? items.length : items.filter((i) => i.category === key).length;
      if (!n) return ""; // no point showing an empty category
      return `<button class="chip" role="tab" data-key="${key}" aria-selected="${key === active}">
        ${label}<span class="n">${n}</span></button>`;
    }).join("");
  }

  function render() {
    const shown = filtered();
    stageEl.className = `stage-${view}`;
    stageEl.innerHTML = !shown.length ? ""
      : view === "shelf" ? shelfHTML(shown)
      : view === "crate" ? crateHTML(shown)
      : gridHTML(shown);
    if (view === "crate") stageEl.querySelectorAll(".crate-wrap").forEach(layoutCrate);
    emptyEl.hidden = shown.length > 0;
    countEl.textContent = `${shown.length} ${shown.length === 1 ? "favorite" : "favorites"}`;
    viewsEl.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.view === view)));
  }

  // ── Detail popup ──────────────────────
  function openDetail(id, push = true) {
    const i = items.find((x) => x.id === id);
    if (!i) return;
    current = i;
    const what = (i.music?.note || "music").toLowerCase();
    detailBody.innerHTML = `
      <article class="detail">
        <div class="art-col">
          ${i.music ? `<button class="cover-btn" id="play" aria-pressed="false"
              aria-label="Play ${esc(i.music.title)}">
              ${coverHTML(i, false, false)}
              <span class="play-pill"><span class="ico" aria-hidden="true">▶</span>
                <span class="lbl">Play ${esc(what)}</span></span>
            </button>
            <p class="song"><span class="what">${esc(i.music.note || "Music")}</span>
              <span class="t">${esc(i.music.title)}</span>${i.music.by ? `<span class="by">${esc(i.music.by)}</span>` : ""}
              <span class="hint"><span class="hint-mouse">Click the cover to play</span><span class="hint-touch">Tap the cover to play</span></span></p>
            <div class="player" id="player"></div>` : coverHTML(i, false, false)}
        </div>
        <div class="info">
          <h2 id="detail-title">${esc(i.title)}</h2>
          <p class="meta">${LABEL[i.category] || ""} · ${esc(i.year)} · ${esc(i.made_by)}${i.platform ? " · " + esc(i.platform) : ""}</p>
          ${i.rating != null ? `<p class="rating">My rating: ${esc(i.rating)}/10</p>` : ""}
          ${i.my_take ? `<p class="take">${esc(i.my_take)}</p>` : ""}
          <h3>What it is</h3>
          <p>${esc(i.summary)}</p>
          ${i.highlights?.length ? `<h3>Highlights</h3><ul>${i.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
        </div>
      </article>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    if (push) history.replaceState(null, "", "#" + id);
  }

  function toggleMusic(btn) {
    const i = current;
    const slot = $("player");
    const playing = btn.getAttribute("aria-pressed") === "true";
    if (playing) {
      slot.innerHTML = "";
    } else {
      // youtube-nocookie keeps YouTube from setting tracking cookies until you press play
      slot.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(i.music.youtube)}?autoplay=1&rel=0&playsinline=1"
        title="${esc(i.music.title)}" allow="autoplay; encrypted-media; picture-in-picture"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    }
    btn.setAttribute("aria-pressed", String(!playing));
    btn.querySelector(".ico").textContent = playing ? "▶" : "■";
    btn.querySelector(".lbl").textContent = playing
      ? `Play ${(i.music.note || "music").toLowerCase()}` : "Stop";
  }

  const closeDetail = () => dialog.close();

  // ── Events ────────────────────────────
  chipsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.key;
    renderChips();
    render();
  });
  searchEl.addEventListener("input", render);
  viewsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b || b.dataset.view === view) return;
    view = b.dataset.view;
    store.set("shelf-view", view);
    render();
  });

  let swiped = false; // a sideways swipe on a crate shouldn't also count as a tap
  stageEl.addEventListener("click", (e) => {
    const wrap = e.target.closest(".crate-wrap");
    if (wrap) {
      if (swiped) { swiped = false; return; }
      const f = e.target.closest("[data-flip]");
      const act = e.target.closest("[data-act]");
      const sleeve = e.target.closest(".sleeve");
      if (f) flip(wrap, Number(f.dataset.flip));
      else if (act?.dataset.act === "open") openDetail(frontId(wrap));
      else if (act?.dataset.act === "listen") { openDetail(frontId(wrap)); toggleMusic($("play")); }
      else if (sleeve?.classList.contains("front")) openDetail(sleeve.dataset.id);
      else if (sleeve) flip(wrap, 0, Number(sleeve.dataset.n));
      return;
    }
    const hit = e.target.closest("[data-id]");
    if (hit) openDetail(hit.dataset.id);
  });

  // Shelf: read the spine you're pointing at, like tilting your head in a library.
  const caption = (spine, on) => {
    const cap = spine.closest(".shelf")?.querySelector(".shelf-caption");
    if (!cap) return;
    cap.classList.toggle("reading", on);
    if (on) cap.dataset.reading = spine.dataset.caption;
  };
  stageEl.addEventListener("pointerover", (e) => {
    const s = e.target.closest(".spine");
    if (s && e.pointerType === "mouse") caption(s, true);
  });
  stageEl.addEventListener("pointerout", (e) => {
    const s = e.target.closest(".spine");
    if (s && !s.contains(e.relatedTarget)) caption(s, false);
  });
  stageEl.addEventListener("focusin", (e) => { const s = e.target.closest(".spine"); if (s) caption(s, true); });
  stageEl.addEventListener("focusout", (e) => { const s = e.target.closest(".spine"); if (s) caption(s, false); });

  // Crate: arrow keys and sideways swipes flip records.
  stageEl.addEventListener("keydown", (e) => {
    const wrap = e.target.closest(".crate-wrap");
    if (!wrap || !e.target.classList.contains("crate")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); flip(wrap, 1); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); flip(wrap, -1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDetail(frontId(wrap)); }
  });
  let drag = null;
  stageEl.addEventListener("pointerdown", (e) => {
    const crate = e.target.closest(".crate");
    if (crate) drag = { crate, x: e.clientX, y: e.clientY };
  });
  stageEl.addEventListener("pointerup", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    const wrap = drag.crate.closest(".crate-wrap");
    drag = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      setTimeout(() => { swiped = false; }, 400);
      flip(wrap, dx < 0 ? 1 : -1);
    }
  });
  stageEl.addEventListener("pointercancel", () => { drag = null; });

  detailBody.addEventListener("click", (e) => {
    const btn = e.target.closest("#play");
    if (btn) toggleMusic(btn);
  });
  $("close").addEventListener("click", closeDetail);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeDetail(); });
  dialog.addEventListener("close", () => {
    detailBody.innerHTML = ""; // stops any music that's playing
    history.replaceState(null, "", location.pathname + location.search);
  });

  $("updated").textContent = new Date(document.lastModified).toLocaleDateString(undefined, {
    year: "numeric", month: "long", day: "numeric"
  });

  renderChips();
  render();
  if (location.hash) openDetail(decodeURIComponent(location.hash.slice(1)), false);
})();
