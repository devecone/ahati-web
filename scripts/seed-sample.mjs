// Sample catalogue for local review. Reads keys from .env.local and does not print them.
import { readFileSync } from "node:fs";
import { deflateSync, crc32 as zlibCrc32 } from "node:zlib";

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

if (!url || !serviceKey || !accessToken) {
  throw new Error("Missing Supabase URL, service key, or access token in .env.local");
}

const artists = [
  {
    slug: "selamawit-bekele",
    name: "Selamawit Bekele",
    mediums: "Oil on linen",
    city: "Addis Ababa",
    featured: true,
    commissions: true,
    bio: "Selamawit Bekele paints the light of Addis Ababa in broad fields of terracotta, cream, and green. She keeps a studio in Kazanchis.",
    palette: ["#8c4a32", "#f4efe4", "#1c1c1c", "#c4a574"],
  },
  {
    slug: "yonas-hailu",
    name: "Yonas Hailu",
    mediums: "Ink and gouache",
    city: "Addis Ababa",
    featured: true,
    commissions: false,
    bio: "Yonas Hailu draws markets, doorways, and the escarpment above the Blue Nile. The sheets are small, built from ink line and a few washes.",
    palette: ["#243044", "#e7dcc8", "#8e4430", "#f7f3ea"],
  },
  {
    slug: "meron-desta",
    name: "Meron Desta",
    mediums: "Photography",
    city: "Dire Dawa",
    featured: true,
    commissions: false,
    bio: "Meron Desta photographs courtyards, stations, and the road between Dire Dawa and Harar. Prints are made in a short run.",
    palette: ["#6e5844", "#d8c3a5", "#2a241c", "#efe6d6"],
  },
  {
    slug: "dawit-mekonnen",
    name: "Dawit Mekonnen",
    mediums: "Ceramic and bronze",
    city: "Addis Ababa",
    featured: false,
    commissions: true,
    bio: "Dawit Mekonnen makes vessels and small figures in ceramic and bronze, fired in a shared kiln in Addis Ababa.",
    palette: ["#5c3a2e", "#e6d3b4", "#8c4a32", "#1c1c1c"],
  },
  {
    slug: "hiwot-alemu",
    name: "Hiwot Alemu",
    mediums: "Linocut and etching",
    city: "Bahir Dar",
    featured: true,
    commissions: true,
    bio: "Hiwot Alemu cuts prints of Lake Tana, the fish market, and the trees along the lake road. Editions are signed and numbered.",
    palette: ["#1f3a34", "#e7d7b8", "#c45c26", "#f4f2e8"],
  },
  {
    slug: "kalkidan-worku",
    name: "Kalkidan Worku",
    mediums: "Acrylic on canvas",
    city: "Gondar",
    featured: false,
    commissions: false,
    bio: "Kalkidan Worku paints the hills and castles of Gondar in flat, high color, from a studio in the old town.",
    palette: ["#3d5c45", "#f3efe4", "#8c4a32", "#1c1c1c"],
  },
  {
    slug: "ephrem-negash",
    name: "Ephrem Negash",
    mediums: "Photography",
    city: "Harar",
    featured: false,
    commissions: false,
    bio: "Ephrem Negash photographs the old city of Harar: gates, lanes, and interior light. The prints are pigment on cotton paper.",
    palette: ["#3a2a22", "#c4a574", "#efe6d6", "#6b2d2d"],
  },
  {
    slug: "tigist-assefa",
    name: "Tigist Assefa",
    mediums: "Wood and textile",
    city: "Addis Ababa",
    featured: false,
    commissions: true,
    bio: "Tigist Assefa builds wall pieces from carved wood and handwoven cotton, and takes a small number of commissions each year.",
    palette: ["#8c4a32", "#f4efe4", "#6b3a2a", "#e7d7b8"],
  },
];

const works = [
  ["morning-on-entoto", "selamawit-bekele", "paintings", "Morning on Entoto", "Oil on linen", 2024, "120 × 90 cm", "A wide view from the ridge above Addis Ababa, painted in terracotta and cream.", 8600000, "available", true, "fields", 0],
  ["meskel-square-late-afternoon", "selamawit-bekele", "paintings", "Meskel Square, Late Afternoon", "Oil on linen", 2023, "100 × 80 cm", "The square held in a few bands of warm light, just before the day turns.", 7400000, "available", false, "bands", 1],
  ["rain-over-kazanchis", "selamawit-bekele", "paintings", "Rain over Kazanchis", "Oil on linen", 2025, "80 × 60 cm", "A small canvas of the neighborhood in rain, mostly green and dark red.", 5200000, "sold", false, "diagonal", 2],
  ["blue-nile-crossing", "yonas-hailu", "paper", "Blue Nile Crossing", "Ink and gouache on paper", 2024, "42 × 30 cm", "The gorge reduced to a dark line and a wash of blue-grey.", 1850000, "available", true, "split", 3],
  ["merkato-cloth", "yonas-hailu", "paper", "Merkato Cloth", "Ink on paper", 2022, "36 × 28 cm", "Stacks of cloth in Merkato, drawn as blocks of color with a thin ink edge.", 1400000, "available", false, "blocks", 4],
  ["a-door-in-piazza", "yonas-hailu", "paper", "A Door in Piazza", "Gouache on paper", 2025, "40 × 30 cm", "One doorway in the Piazza, with the street left almost blank.", 1600000, "sold", false, "door", 5],
  ["station-at-dawn", "meron-desta", "photography", "Station at Dawn, Dire Dawa", "Archival pigment print, edition of 8", 2024, "60 × 40 cm", "The platform before the first train, printed on cotton paper.", 2800000, "available", true, "window", 6],
  ["courtyard-harar", "meron-desta", "photography", "Courtyard, Harar", "Archival pigment print, edition of 8", 2023, "50 × 50 cm", "An interior court, with one wall in sun and the rest in shade.", 2400000, "available", false, "window", 7],
  ["coffee-vessel", "dawit-mekonnen", "sculpture", "Coffee Vessel", "Stoneware", 2024, "28 × 18 × 18 cm", "A low stoneware pot, glazed in a dry terracotta.", 2200000, "available", false, "vessel", 0],
  ["small-figure-standing", "dawit-mekonnen", "sculpture", "Small Figure, Standing", "Bronze", 2023, "34 × 12 × 10 cm", "A small standing figure, cast in bronze with the surface left uneven.", 4600000, "sold", false, "figure", 1],
  ["lake-tana-morning", "hiwot-alemu", "prints", "Lake Tana, Morning", "Linocut, edition of 20", 2025, "40 × 30 cm", "The lake as a few cut lines and a wide band of green.", 950000, "available", true, "ripples", 2],
  ["fish-market", "hiwot-alemu", "prints", "Fish Market", "Etching, edition of 15", 2024, "35 × 25 cm", "Stalls along the lake, printed in a short numbered edition.", 800000, "available", false, "blocks", 3],
  ["castles-in-a-green-hill", "kalkidan-worku", "paintings", "Castles in a Green Hill", "Acrylic on canvas", 2024, "110 × 90 cm", "The royal enclosure set into a flat green hill.", 6400000, "available", false, "arch", 4],
  ["fasiladas-in-white", "kalkidan-worku", "paintings", "Fasilides in White", "Acrylic on canvas", 2022, "70 × 70 cm", "A square canvas of pale walls against a dark sky.", 4100000, "sold", false, "fields", 5],
  ["hyena-gate", "ephrem-negash", "photography", "Hyena Gate", "Archival pigment print, edition of 6", 2024, "70 × 50 cm", "The gate at dusk, with the lane falling into shadow.", 3200000, "available", false, "window", 6],
  ["woven-panel-terracotta", "tigist-assefa", "sculpture", "Woven Panel, Terracotta", "Wood and cotton", 2025, "90 × 60 × 6 cm", "A wall panel of carved wood and handwoven cotton in terracotta and cream.", 3800000, "available", false, "weave", 7],
];

function sqlString(value) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

function crc32(buffer) {
  return zlibCrc32(buffer) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const name = Buffer.from(type);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([length, name, data, checksum]);
}

function hex(value) {
  return [parseInt(value.slice(1, 3), 16), parseInt(value.slice(3, 5), 16), parseInt(value.slice(5, 7), 16)];
}

function mix(a, b, t) {
  return a.map((channel, index) => Math.round(channel + (b[index] - channel) * t));
}

function png(width, height, paint) {
  const stride = width * 3 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const row = y * stride;
    raw[row] = 0;
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = paint(x, y, width, height);
      const index = row + 1 + x * 3;
      raw[index] = r;
      raw[index + 1] = g;
      raw[index + 2] = b;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 6 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function compose(kind, colors, shift) {
  const ground = hex(colors[0]);
  const paper = hex(colors[1]);
  const ink = hex(colors[2]);
  const accent = hex(colors[3] ?? colors[1]);
  return (x, y, w, h) => {
    const nx = x / w;
    const ny = y / h;
    if (kind === "fields") {
      if (nx < 0.38 + shift * 0.02) return paper;
      if (nx < 0.42) return accent;
      return ground;
    }
    if (kind === "bands") {
      const band = Math.floor(ny * 4);
      return [ground, paper, accent, ink][band] ?? ground;
    }
    if (kind === "diagonal") {
      return nx + ny < 1.05 ? mix(ground, ink, ny) : paper;
    }
    if (kind === "split") {
      return ny < 0.62 ? mix(ink, paper, nx * 0.35) : mix(ground, accent, 0.25);
    }
    if (kind === "blocks") {
      const col = Math.floor(nx * 4);
      const row = Math.floor(ny * 5);
      return (col + row + shift) % 3 === 0 ? accent : (col + row) % 2 === 0 ? paper : ground;
    }
    if (kind === "door") {
      const inside = nx > 0.28 && nx < 0.72 && ny > 0.16 && ny < 0.9;
      return inside ? mix(ink, ground, 0.4) : paper;
    }
    if (kind === "window") {
      const base = mix(paper, ground, ny);
      const inside = nx > 0.18 && nx < 0.78 && ny > 0.2 && ny < 0.68;
      return inside ? mix(base, ink, 0.55) : base;
    }
    if (kind === "vessel") {
      const dx = (nx - 0.5) / 0.22;
      const dy = (ny - 0.58) / 0.28;
      return dx * dx + dy * dy < 1 ? accent : paper;
    }
    if (kind === "figure") {
      const head = (nx - 0.5) ** 2 + (ny - 0.34) ** 2 < 0.035;
      const body = Math.abs(nx - 0.5) < 0.16 && ny > 0.46 && ny < 0.88;
      return head || body ? ink : paper;
    }
    if (kind === "ripples") {
      const d = Math.hypot(nx - 0.5, (ny - 0.55) * 0.8);
      return Math.floor(d * 10) % 2 === 0 ? ground : paper;
    }
    if (kind === "arch") {
      const inWall = ny > 0.22 && Math.abs(nx - 0.5) < 0.28;
      const inArch = Math.hypot(nx - 0.5, ny - 0.42) < 0.2 && ny < 0.42;
      return inWall || inArch ? paper : ground;
    }
    if (kind === "weave") {
      const stripe = Math.floor(nx * 12) % 2 === Math.floor(ny * 18) % 2;
      return stripe ? accent : paper;
    }
    const dx = nx - 0.5;
    const dy = ny - 0.42;
    return dx * dx + dy * dy < 0.12 ? accent : ground;
  };
}

function portraitPaint(colors) {
  const ground = hex(colors[0]);
  const paper = hex(colors[1]);
  const ink = hex(colors[2]);
  return (x, y, w, h) => {
    const nx = x / w;
    const ny = y / h;
    const head = (nx - 0.5) ** 2 * 1.2 + (ny - 0.36) ** 2 < 0.045;
    const body = Math.abs(nx - 0.5) < 0.22 - (ny - 0.5) * 0.05 && ny > 0.5 && ny < 0.92;
    if (head || body) return ink;
    return ny < 0.72 ? paper : mix(paper, ground, 0.45);
  };
}

async function upload(path, bytes) {
  const endpoint = `${url}/storage/v1/object/catalogue/${path}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      "Content-Type": "image/png",
      "x-upsert": "true",
      "cache-control": "public, max-age=31536000",
    },
    body: bytes,
  });
  if (response.ok) return;
  const detail = await response.text();
  throw new Error(`Upload failed for ${path} (${response.status}): ${detail.slice(0, 180)}`);
}

async function query(statement) {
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
  return text;
}

const files = [];
for (const artist of artists) {
  files.push([`sample/${artist.slug}.png`, png(800, 1000, portraitPaint(artist.palette))]);
}
for (const work of works) {
  const artist = artists.find((item) => item.slug === work[1]);
  const painter = compose(work[11], artist.palette, work[12]);
  files.push([`sample/${work[0]}.png`, png(900, 1125, painter)]);
  if (work[10]) {
    const alt = artist.palette.slice(1).concat(artist.palette[0]);
    files.push([`sample/${work[0]}-alt.png`, png(900, 1125, compose(work[11], alt, work[12] + 1))]);
  }
}

console.log(`Uploading ${files.length} images`);
for (const [path, bytes] of files) {
  await upload(path, bytes);
  console.log(`  ${path} (${bytes.length} bytes)`);
}

const artistSql = artists
  .map(
    (artist) => `(${[
      sqlString(artist.slug),
      sqlString(artist.name),
      sqlString(artist.mediums),
      sqlString(artist.city),
      sqlString(artist.bio),
      sqlString(`sample/${artist.slug}.png`),
      artist.featured,
      artist.commissions,
      sqlString("published"),
      "now()",
    ].join(", ")})`,
  )
  .join(",\n");

const workSql = works
  .map((work, index) => {
    const [slug, artist, category, title, medium, year, dimensions, description, price, availability, featured, ,] = work;
    const secondary = featured ? sqlString(`sample/${slug}-alt.png`) : "null";
    return `(${[
      sqlString(slug),
      `(select id from public.artists where slug = ${sqlString(artist)})`,
      `(select id from public.categories where slug = ${sqlString(category)})`,
      sqlString(title),
      sqlString(medium),
      year,
      sqlString(dimensions),
      sqlString(description),
      price,
      sqlString(availability),
      featured,
      sqlString(`sample/${slug}.png`),
      sqlString(title),
      secondary,
      sqlString("published"),
      `now() - interval '${index} days'`,
    ].join(", ")})`;
  })
  .join(",\n");

const statement = `
begin;
alter table public.artists disable trigger artists_enforce_publish;
alter table public.works disable trigger works_enforce_publish;

insert into public.artists (
  slug, name, mediums, city, bio, portrait_path, featured, accepts_commissions, publish_state, published_at
) values
${artistSql}
on conflict (slug) do update set
  name = excluded.name,
  mediums = excluded.mediums,
  city = excluded.city,
  bio = excluded.bio,
  portrait_path = excluded.portrait_path,
  featured = excluded.featured,
  accepts_commissions = excluded.accepts_commissions,
  publish_state = 'published',
  published_at = coalesce(public.artists.published_at, now());

insert into public.works (
  slug, artist_id, category_id, title, medium, year, dimensions, description, price_minor, availability,
  featured, image_path, image_alt, secondary_image_path, publish_state, published_at
) values
${workSql}
on conflict (slug) do update set
  artist_id = excluded.artist_id,
  category_id = excluded.category_id,
  title = excluded.title,
  medium = excluded.medium,
  year = excluded.year,
  dimensions = excluded.dimensions,
  description = excluded.description,
  price_minor = excluded.price_minor,
  availability = excluded.availability,
  featured = excluded.featured,
  image_path = excluded.image_path,
  image_alt = excluded.image_alt,
  secondary_image_path = excluded.secondary_image_path,
  publish_state = 'published',
  published_at = coalesce(public.works.published_at, excluded.published_at);

delete from public.enquiries where email like '%@example.com';
insert into public.enquiries (kind, work_id, artist_id, name, email, phone, message) values
(
  'work',
  (select id from public.works where slug = 'morning-on-entoto'),
  (select id from public.artists where slug = 'selamawit-bekele'),
  'Abebech Tadesse',
  'abebech.tadesse@example.com',
  '+251911000001',
  'I would like to know if Morning on Entoto is still available, and whether I can see it at the gallery.'
),
(
  'contact',
  null,
  null,
  'Henok Lemma',
  'henok.lemma@example.com',
  '+251922000002',
  'I am visiting Addis Ababa next month and would like to know when the gallery is open for a viewing.'
),
(
  'commission',
  null,
  (select id from public.artists where slug = 'hiwot-alemu'),
  'Frehiwot Girma',
  'frehiwot.girma@example.com',
  '+251933000003',
  'I would like to ask Hiwot Alemu about a small linocut of Lake Tana, similar in scale to the edition already shown.'
);

alter table public.artists enable trigger artists_enforce_publish;
alter table public.works enable trigger works_enforce_publish;
commit;

select
  (select count(*) from public.artists where publish_state = 'published') as artists,
  (select count(*) from public.works where publish_state = 'published') as works,
  (select count(*) from public.enquiries) as enquiries;
`;

console.log("Writing catalogue rows");
const result = await query(statement);
console.log(result);
