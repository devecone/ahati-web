import { readFileSync } from "node:fs";

const envFile = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
for (const line of envFile.split(/\r?\n/)) {
  const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (!match || process.env[match[1]]) continue;
  process.env[match[1]] = match[2].replace(/^"|"$/g, "");
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const accessToken = process.env.SUPABASE_ACCESS_TOKEN;
const projectRef = new URL(url).hostname.split(".")[0];
const root = "C:/Users/Biruk/Documents/Ahati/pics";

const portraits = [
  ["selamawit-bekele", "selamawit.jpg"],
  ["yonas-hailu", "yonas.jpg"],
  ["meron-desta", "meron.jpg"],
  ["dawit-mekonnen", "dawit.jpg"],
  ["hiwot-alemu", "Hiwot Alemu.jpg"],
  ["kalkidan-worku", "Kalkidan.jpg"],
  ["ephrem-negash", "Ephrem.jpg"],
  ["tigist-assefa", "Tigist.jpg"],
];

const works = [
  ["morning-on-entoto", "morning-on-entoto.webp", "morning on entoto second view.webp"],
  ["meskel-square-late-afternoon", "mesqel square late afternoon.webp", null],
  ["rain-over-kazanchis", "Rain over Kazanchis.webp", null],
  ["castles-in-a-green-hill", "Castles in a Green Hill.webp", null],
  ["fasiladas-in-white", "Fasilides in White.webp", null],
  ["blue-nile-crossing", "Blue Nile Crossing.webp", "Blue Nile Crossing (Second View).webp"],
  ["merkato-cloth", "Merkato Cloth.webp", null],
  ["a-door-in-piazza", "A Door in Piazza.webp", null],
  ["station-at-dawn", "Station at Dawn, Dire Dawa.webp", "Station at Dawn, Dire Dawa (Second View).webp"],
  ["courtyard-harar", "Courtyard, Hara.webp", null],
  ["hyena-gate", "Hyena Gate.webp", null],
  ["coffee-vessel", "Coffee Vessel — Dawit Mekonne.webp", null],
  ["small-figure-standing", "Small Figure, Standing — Dawit Mekonnen.webp", null],
  ["woven-panel-terracotta", "Woven Panel, Terracotta.webp", null],
  ["lake-tana-morning", "Lake Tana, Morning - Hiwot Alemu.webp", "Lake Tana, Morning (View 2).webp"],
  ["fish-market", "Fish Market - Hiwot Alemu.webp", null],
];

function typeFor(name) {
  return name.toLowerCase().endsWith(".webp") ? "image/webp" : "image/jpeg";
}

async function upload(path, file) {
  const bytes = readFileSync(`${root}/${file}`);
  const response = await fetch(`${url}/storage/v1/object/catalogue/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      "Content-Type": typeFor(file),
      "x-upsert": "true",
      "cache-control": "public, max-age=31536000",
    },
    body: bytes,
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Upload failed for ${path} (${response.status}): ${detail.slice(0, 180)}`);
  }
  console.log(`  ${path} (${bytes.length} bytes)`);
  return path;
}

const portraitPaths = [];
for (const [slug, file] of portraits) {
  portraitPaths.push([slug, await upload(`sample/${slug}.jpg`, file)]);
}

const workPaths = [];
for (const [slug, file, alt] of works) {
  const image = await upload(`sample/${slug}.webp`, file);
  const secondary = alt ? await upload(`sample/${slug}-alt.webp`, alt) : null;
  workPaths.push([slug, image, secondary]);
}

function sqlString(value) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

const portraitSql = portraitPaths
  .map(([slug, path]) => `update public.artists set portrait_path = ${sqlString(path)} where slug = ${sqlString(slug)};`)
  .join("\n");

const workSql = workPaths
  .map(([slug, image, secondary]) => {
    const alt = secondary ? sqlString(secondary) : "null";
    return `update public.works set image_path = ${sqlString(image)}, secondary_image_path = ${alt} where slug = ${sqlString(slug)};`;
  })
  .join("\n");

const statement = `
${portraitSql}
${workSql}
select 'artists' as kind, slug, portrait_path as path from public.artists order by slug;
select 'works' as kind, slug, image_path as path, secondary_image_path as alt from public.works order by slug;
`;

const response = await fetch(`https://api.supabase.com/v1/projects/${projectRef}/database/query`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ query: statement }),
});
const text = await response.text();
if (!response.ok) {
  throw new Error(`Database query failed (${response.status}): ${text.slice(0, 800)}`);
}
console.log(text);
