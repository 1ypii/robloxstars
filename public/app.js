const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const verifiedOnly = document.getElementById("verifiedOnly");
const count = document.getElementById("count");
const tabs = document.querySelectorAll(".tab");

const month = 30 * 864e5;
const checkSvg = '<svg class="check" width="15" height="15" viewBox="0 0 28 28" role="img" aria-label="verified"><rect x="5.88818" y="0" width="22.89" height="22.89" transform="rotate(15 5.88818 0)" fill="#0066FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20.543 8.7508L20.549 8.7568C21.15 9.3578 21.15 10.3318 20.549 10.9328L11.817 19.6648L7.45 15.2968C6.85 14.6958 6.85 13.7218 7.45 13.1218L7.457 13.1148C8.058 12.5138 9.031 12.5138 9.633 13.1148L11.817 15.2998L18.367 8.7508C18.968 8.1498 19.942 8.1498 20.543 8.7508Z" fill="#fff"/></svg>';
const starSvg = '<svg class="check" width="15" height="15" viewBox="-1 -1 50 50" role="img" aria-label="star creator"><path fill-rule="evenodd" fill="#fff" d="M28.8 0.2C28.5 0.6 28.2 0.8 27.3 1C26.4 1.2 24.9 2 24.1 2.5C23.9 2.7 23.6 3 23.4 3.1C23.1 3.3 22.7 3.6 22.4 3.9C21.3 4.8 20.4 5.5 19.8 6C19.6 6.2 19 6.6 18.6 7C17.7 7.6 17.5 7.7 16.4 8.4C16 8.7 15.5 9 15.2 9C15 9.1 14.5 9.3 14.1 9.5C13.3 9.8 12.2 10 10.5 10C9.8 10 9.6 10 9.4 10.2C8.8 10.7 8.9 11.4 9.8 12C10.1 12.2 10.5 12.5 10.8 12.7C11 12.8 11.4 13 11.7 13.1C11.9 13.2 12.5 13.4 12.9 13.6C13.6 13.9 13.8 13.9 15.2 14C17.4 14.1 17.5 14.3 16 15.9C15.5 16.5 14.8 17.3 14.5 17.6C14.2 18 13.8 18.5 13.6 18.8C13.4 19 13.1 19.3 13 19.5C12.9 19.7 12.3 20.5 11.5 21.5C10.3 23.2 9.6 24.1 9.1 25.1C9 25.3 8.7 25.7 8.6 25.9C8.4 26.2 8.1 26.6 8 26.9C7.8 27.1 7.6 27.5 7.4 27.6C7.3 27.8 7.1 28.3 6.9 28.7C6.7 29.1 6.5 29.5 6.4 29.5C6.4 29.6 6.2 29.9 6.1 30.3C5.9 30.7 5.6 31.2 5.5 31.5C5.3 31.8 5 32.3 4.9 32.5C4.9 32.8 4.6 33.3 4.5 33.6C4.3 33.9 4.1 34.4 4 34.9C3.9 35.3 3.6 35.9 3.5 36.3C3.3 36.6 3.1 37.3 3 37.6C2.9 38 2.6 38.8 2.5 39.2C2.1 40.2 1.8 41.8 1.7 43.5C1.7 44.3 1.7 44.3 2 44.6C2.6 45.2 3.3 44.8 4 43.4C4.4 42.6 4.8 41.9 5.4 41C5.5 40.8 5.8 40.4 6 40.1C6.3 39.5 8 37.1 9 35.9C9.9 34.8 12.2 32.5 13 32C13.3 31.8 13.9 31.3 14.3 31C14.7 30.7 15.3 30.2 15.6 30C16 29.8 16.4 29.6 16.5 29.4C16.7 29.3 17.2 29 17.6 28.8C18.1 28.6 18.6 28.3 18.8 28.2C19.2 27.9 19.4 27.9 19.7 28.2C20 28.5 19.9 28.7 19.5 29.4C19.3 29.7 19.1 30.1 19.1 30.3C19 30.5 18.8 31.1 18.6 31.6C17.6 34.1 17.6 35.7 18.7 35.8C19.1 35.8 19.2 35.8 19.6 35.3C21.1 33.5 21.4 33.3 23 32.2C23.2 32.1 23.6 31.8 23.9 31.6C24.1 31.4 24.4 31.2 24.6 31.1C25.9 30.5 26.9 30.1 27.2 30C27.5 29.9 27.9 29.7 28.3 29.6C29.1 29.2 29.9 29.1 32.2 28.9C33.5 28.7 34.3 28.6 35 28.4C35.6 28.3 36.4 28.1 36.7 28C37.1 27.9 37.6 27.7 37.9 27.5C38.1 27.4 38.6 27.1 38.9 27C39.9 26.6 42.2 24.7 43.3 23.4C43.9 22.6 44.5 21.8 44.9 20.8C45.1 20.4 45.3 19.9 45.5 19.6C46.1 18.4 46.6 14.5 46.4 13C46.3 12.5 46.1 11.6 46.1 11.1C45.9 10.1 45.9 10 44.9 7.9C44.1 6.2 42.1 3.9 40.8 3C40.5 2.8 40.3 2.6 40.1 2.5C40 2.4 39.7 2.1 39.3 2C38.9 1.8 38.4 1.5 38.1 1.4C37.9 1.2 37.2 1 36.8 0.8C36.1 0.7 35.8 0.5 35.6 0.3L35.3 0 32.1 0L28.9 0 28.8 0.2M32.5 3.3C31.9 3.6 31.2 4.5 31 5.1C30.9 5.4 30.6 6 30.4 6.4C30.3 6.8 30 7.3 29.9 7.7C29.5 8.8 29.1 9 26.8 9.1C24.9 9.1 24.5 9.2 23.8 9.7C22.9 10.2 22.6 11.1 23.1 12.1C23.3 12.4 24.3 13.4 25.2 14.1C26.6 15.2 26.8 15.4 26.9 15.8C27 16.4 26.9 17.2 26.6 18.1C26 19.7 25.8 21.2 26.1 21.8C26.3 22.1 27 22.7 27.4 22.8C28 23.1 28.7 22.8 30.5 21.6C30.8 21.4 31.3 21.1 31.5 21C31.8 20.9 32.1 20.7 32.3 20.5C32.9 20.1 33.2 20.1 33.9 20.6C34.2 20.8 34.6 21.1 34.8 21.1C35 21.2 35.3 21.4 35.4 21.6C35.6 21.7 36 22 36.4 22.1C36.8 22.3 37.2 22.6 37.4 22.7C38.2 23.1 39.2 22.8 39.8 21.9C40.1 21.4 40 20.2 39.5 18.3C39.1 17.1 39.1 16.8 39.1 16.2C39.2 15.5 39 15.7 40.5 14.4C42.7 12.6 43 12.3 43.1 11.5C43.3 10.6 42.9 10 42 9.5C41.3 9.2 41.2 9.2 39.3 9.1C36.7 8.9 36.5 8.8 36.1 7.4C36 7.1 35.7 6.5 35.5 6.1C35.3 5.7 35.1 5.2 35 5C34.9 4.5 34 3.6 33.6 3.3C33.3 3.2 32.7 3.2 32.5 3.3"/></svg>';

let data = { stars: [], left: [] };
let view = ["all", "new", "left"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "all";

function ago(iso) {
  const ms = Date.now() - new Date(iso).getTime();
  if (!(ms >= 0)) return "";
  const days = Math.floor(ms / 864e5);
  if (days < 1) return "today";
  if (days < 14) return `${days}d ago`;
  if (days < 60) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function isNew(s) {
  return s.added && Date.now() - new Date(s.added).getTime() < month;
}

function card(s) {
  const a = document.createElement("a");
  a.className = view === "left" ? "card gone" : "card";
  a.href = `https://www.roblox.com/users/${Number(s.id)}/profile`;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  const face = document.createElement("div");
  face.className = "face";
  if (typeof s.avatar === "string" && s.avatar.startsWith("https://tr.rbxcdn.com/")) {
    const img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.onload = () => img.classList.add("in");
    img.onerror = () => face.replaceChildren(String(s.name)[0].toUpperCase());
    img.src = s.avatar;
    face.append(img);
  } else {
    face.textContent = String(s.name)[0].toUpperCase();
  }

  const who = document.createElement("div");
  who.className = "who";
  const display = document.createElement("span");
  display.className = "display";
  display.textContent = s.display || s.name;
  who.append(display);
  if (s.verified) who.insertAdjacentHTML("beforeend", checkSvg);
  if (view !== "left") who.insertAdjacentHTML("beforeend", starSvg);

  const handle = document.createElement("div");
  handle.className = "handle";
  const at = document.createElement("span");
  at.textContent = "@";
  handle.append(at, s.name);

  const meta = document.createElement("div");
  meta.className = "meta";
  const left = document.createElement("span");
  left.textContent = `id ${Number(s.id)}`;
  const right = document.createElement("span");
  if (view === "left") {
    right.className = "out";
    right.textContent = `left ${ago(s.left)}`;
  } else if (isNew(s)) {
    right.className = "hot";
    right.textContent = `new ${ago(s.added)}`;
  }
  meta.append(left, right);

  a.append(face, who, handle, meta);
  return a;
}

function list() {
  let rows = view === "left" ? data.left.slice() : view === "new" ? data.stars.filter(isNew) : data.stars.slice();

  const q = search.value.trim().toLowerCase();
  if (q) rows = rows.filter((s) => s.name.toLowerCase().includes(q) || (s.display || "").toLowerCase().includes(q));
  if (verifiedOnly.getAttribute("aria-pressed") === "true") rows = rows.filter((s) => s.verified);

  const by = view === "left" ? "left" : "added";
  if (sort.value === "az") rows.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  else if (sort.value === "newest" || view !== "all") rows.sort((a, b) => (b[by] || "").localeCompare(a[by] || ""));

  return rows;
}

function render() {
  const rows = list();
  const frag = document.createDocumentFragment();
  for (const s of rows) frag.append(card(s));
  grid.replaceChildren(frag);

  count.textContent = `${rows.length} shown`;
  empty.hidden = rows.length > 0;
  if (!rows.length) {
    if (search.value.trim() || verifiedOnly.getAttribute("aria-pressed") === "true") empty.textContent = "nobody matches that";
    else if (view === "new") empty.textContent = "no new star creators in the last month";
    else if (view === "left") empty.textContent = "nobody has left the program since tracking started";
    else empty.textContent = "nothing here yet";
  }
}

function swap() {
  grid.classList.add("swap");
  setTimeout(() => {
    render();
    grid.classList.remove("swap");
  }, 150);
}

function setView(next) {
  view = next;
  for (const t of tabs) t.classList.toggle("on", t.dataset.view === view);
  history.replaceState(null, "", view === "all" ? location.pathname : `#${view}`);
  swap();
}

for (const t of tabs) t.addEventListener("click", () => setView(t.dataset.view));
search.addEventListener("input", render);
sort.addEventListener("change", render);
verifiedOnly.addEventListener("click", () => {
  verifiedOnly.setAttribute("aria-pressed", verifiedOnly.getAttribute("aria-pressed") === "true" ? "false" : "true");
  render();
});

fetch("/data/stars.json")
  .then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  })
  .then((d) => {
    data = { stars: Array.isArray(d.stars) ? d.stars : [], left: Array.isArray(d.left) ? d.left : [] };
    document.getElementById("statTotal").textContent = data.stars.length.toLocaleString();
    document.getElementById("statVerified").textContent = data.stars.filter((s) => s.verified).length.toLocaleString();
    document.getElementById("statNew").textContent = data.stars.filter(isNew).length.toLocaleString();
    for (const t of tabs) t.classList.toggle("on", t.dataset.view === view);
    render();
  })
  .catch(() => {
    empty.hidden = false;
    empty.textContent = "couldnt load the list, try again in a bit";
  });
