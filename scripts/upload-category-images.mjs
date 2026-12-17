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
const root = "C:/Users/Biruk/Documents/Ahati";

const files = [
  ["categories/paintings.jpg", `${root}/paintings.jpg`, "image/jpeg"],
  ["categories/paper.jpg", `${root}/paper.jpg`, "image/jpeg"],
  ["categories/photography.jpg", new URL("../.tmp-photography.jpg", import.meta.url), "image/jpeg"],
  ["categories/sculpture.jpg", `${root}/sculptures.jpg`, "image/jpeg"],
  ["categories/prints.avif", `${root}/prints.avif`, "image/avif"],
];

async function upload(path, file, type) {
  const bytes = readFileSync(file);
  const response = await fetch(`${url}/storage/v1/object/catalogue/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      "Content-Type": type,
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
}

if (!process.argv.includes("--sql-only")) {
  for (const [path, file, type] of files) {
    await upload(path, file, type);
  }
}

const statement = `
${readFileSync(new URL("../supabase/migrations/0002_category_images.sql", import.meta.url), "utf8")}
select slug, image_path from public.categories order by sort_order;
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
  throw new Error(`Database query failed (${response.status}): ${text.slice(0, 400)}`);
}
console.log(text);
