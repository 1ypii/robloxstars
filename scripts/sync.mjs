import { readFile, writeFile } from "node:fs/promises";

const groupId = 4199740;
const roleId = 28395549;
const out = new URL("../public/data/stars.json", import.meta.url);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  for (let tries = 0; tries < 6; tries++) {
    const res = await fetch(url, { headers: { accept: "application/json" } });
    if (res.ok) return res.json();
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} ${url}`);
    await sleep(15000 * (tries + 1));
  }
  throw new Error(`gave up on ${url}`);
}

async function roster() {
  const users = [];
  let cursor = "";
  do {
    const page = await get(
      `https://groups.roblox.com/v1/groups/${groupId}/roles/${roleId}/users?limit=100&sortOrder=Asc${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`
    );
    for (const u of page.data) users.push(u);
    cursor = page.nextPageCursor;
  } while (cursor);
  return users;
}

async function headshots(ids) {
  const urls = new Map();
  for (let i = 0; i < ids.length; i += 100) {
    const batch = ids.slice(i, i + 100);
    const res = await get(
      `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${batch.join(",")}&size=150x150&format=Webp&isCircular=false`
    );
    for (const t of res.data) {
      if (t.state === "Completed" && t.imageUrl?.startsWith("https://")) urls.set(t.targetId, t.imageUrl);
    }
  }
  return urls;
}

let prev = null;
try {
  prev = JSON.parse(await readFile(out, "utf8"));
} catch {}

const users = await roster();
if (!users.length || (prev && users.length < prev.stars.length / 2)) {
  throw new Error(`roster came back with ${users.length} users, not overwriting`);
}

const now = new Date().toISOString();
const prevStars = new Map((prev?.stars ?? []).map((s) => [s.id, s]));
const urls = await headshots(users.map((u) => u.userId));

const stars = users.map((u) => ({
  id: u.userId,
  name: u.username,
  display: u.displayName,
  verified: !!u.hasVerifiedBadge,
  avatar: urls.get(u.userId) ?? null,
  added: prevStars.has(u.userId) ? prevStars.get(u.userId).added : prev ? now : null,
}));

const current = new Set(stars.map((s) => s.id));
const left = (prev?.left ?? []).filter((s) => !current.has(s.id));
for (const s of prev?.stars ?? []) {
  if (!current.has(s.id)) left.push({ ...s, left: now });
}

await writeFile(out, JSON.stringify({ synced: now, stars, left }));
console.log(`${stars.length} stars ${left.length} left`);
