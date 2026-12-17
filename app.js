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

  const $ = (id) => document.getElementById(id);
  const chipsEl = $("chips"), gridEl = $("grid"), countEl = $("count");
  const emptyEl = $("empty"), searchEl = $("search");
  const dialog = $("detail"), detailBody = $("detail-body");

  let active = "all";
  let current = null;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const hasJapanese = (s) => /[぀-ヿ一-龯]/.test(s || "");

  function coverHTML(item, withBadge) {
    const [c1, c2] = item.colors || ["#444", "#111"];
    const img = item.cover
      ? `<img class="fill" src="${esc(item.cover)}" alt="" aria-hidden="true" loading="lazy">
         <img class="art" src="${esc(item.cover)}" alt="${esc(item.title)} cover art" loading="lazy">`
      : "";
    const art = item.cover
      ? ""
      : `<span class="kicker ${hasJapanese(item.kicker) ? "jp" : ""}">${esc(item.kicker)}</span>
         <span class="mark ${hasJapanese(item.mark) ? "jp" : ""}">${esc(item.mark)}</span>`;
    const badge = withBadge ? `<span class="badge">${LABEL[item.category] || ""}</span>` : "";
    return `<div class="cover" style="--c1:${esc(c1)};--c2:${esc(c2)}">${img}${badge}${art}</div>`;
  }

  function renderChips() {
    chipsEl.innerHTML = CATEGORIES.map(({ key, label }) => {
      const n = key === "all" ? items.length : items.filter((i) => i.category === key).length;
      return `<button class="chip" role="tab" data-key="${key}" aria-selected="${key === active}">
        ${label}<span class="n">${n}</span></button>`;
    }).join("");
  }

  function render() {
    const q = searchEl.value.trim().toLowerCase();
    const shown = items.filter((i) =>
      (active === "all" || i.category === active) &&
      (!q || [i.title, i.made_by, i.kicker, i.summary].join(" ").toLowerCase().includes(q))
    );
    gridEl.innerHTML = shown.map((i) => `
      <li><button class="card" data-id="${esc(i.id)}">
        ${coverHTML(i, active === "all")}
        <h2>${esc(i.title)}</h2>
        <div class="meta">${esc(i.year)}${i.platform ? " · " + esc(i.platform) : ""}</div>
      </button></li>`).join("");
    emptyEl.hidden = shown.length > 0;
    countEl.textContent = `${shown.length} ${shown.length === 1 ? "favorite" : "favorites"}`;
  }

  function openDetail(id, push = true) {
    const i = items.find((x) => x.id === id);
    if (!i) return;
    current = i;
    detailBody.innerHTML = `
      <article class="detail">
        <div class="art-col">
          ${i.music ? `<button class="cover-btn" id="play" aria-pressed="false"
              aria-label="Play ${esc(i.music.title)}">
              ${coverHTML(i, false)}
              <span class="play-pill"><span class="ico" aria-hidden="true">▶</span>
                <span class="lbl">Play ${esc((i.music.note || "music").toLowerCase())}</span></span>
            </button>
            <p class="song"><span class="t">${esc(i.music.title)}</span>${i.music.by ? `<br>${esc(i.music.by)}` : ""}</p>
            <div class="player" id="player"></div>` : coverHTML(i, false)}
        </div>
        <div>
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

  function closeDetail() {
    dialog.close();
  }

  chipsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.key;
    renderChips();
    render();
  });
  searchEl.addEventListener("input", render);
  gridEl.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openDetail(card.dataset.id);
  });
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
