export const locales = ["en", "am", "om", "ti"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  am: "አማ",
  om: "Oro",
  ti: "ትግ",
};

export const localeNames: Record<Locale, string> = {
  en: "English",
  am: "አማርኛ",
  om: "Afaan Oromoo",
  ti: "ትግርኛ",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function resolveLocale(value: string | null | undefined): Locale {
  return value && isLocale(value) ? value : "en";
}

export function localePath(locale: Locale, path: string): string {
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${suffix === "/" ? "" : suffix}`;
}

const en = {
  language: "Language",
  openMenu: "Open navigation menu",
  closeMenu: "Close menu",
  back: "Back",
  close: "Close",
  sold: "Sold",
  artistUnknown: "Artist unknown",
  empty: "Nothing is published in this part of the catalogue yet.",
  loadingArtist: "Loading the artist…",
  loadingWork: "Loading the work…",
  loadingCatalogue: "Loading the catalogue…",
  worksCount: "{count} works",
  slide: "Show slide {n}",
  nav: {
    categories: "Categories",
    artists: "Artists",
    custom: "Custom Art",
    info: "Info",
    enquire: "Enquire",
    about: "About",
    contact: "Contact",
    shipping: "Shipping",
    faq: "FAQ",
    privacy: "Privacy",
    terms: "Terms",
  },
  categories: {
    paintings: "Paintings",
    paper: "Works on Paper",
    photography: "Photography",
    sculpture: "Sculpture",
    prints: "Prints",
  },
  home: {
    arrivals: "New arrivals",
    artists: "Artists",
    custom: "Custom art",
    customBody: "Choose an artist and send a request. The gallery keeps the message. A commission is not an order.",
    request: "Request a piece",
    heroKicker: "The gallery",
  },
  footer: {
    writeTitle: "Write to the gallery",
    writeBody: "A work is purchased by writing or calling the gallery. The message is kept for the gallery to read.",
    blurb: "A gallery for original work.",
    catalogue: "Catalogue",
    contact: "Contact",
    info: "Info",
  },
  about: {
    title: "About",
    p1: "Ahati is a gallery for original work. You can look through the catalogue without an account. Prices are in Ethiopian birr.",
    p2: "Interest in a work is a message to the gallery. Staff publish artists and works from the desk, and they record who published each one.",
  },
  contact: {
    title: "Contact",
    lead: "Write about a work, a visit, or anything else. You can also call the gallery.",
  },
  custom: {
    title: "Custom Art",
    lead: "A request names the artist and the piece you have in mind. It confirms nothing and takes no payment. The gallery reads it from the desk.",
  },
  shipping: {
    title: "Shipping",
    body: "Delivery is arranged with the gallery after you enquire. The catalogue does not collect a shipping payment. Tell us where the work would go, and the gallery will reply with the practical details.",
  },
  faq: {
    title: "FAQ",
    buyQ: "How do I buy a work?",
    buyA: "Open the work and send a message. The gallery reads it from the desk and replies to you.",
    soldQ: "Why do some works say Sold?",
    soldA: "Sold is the label for a work that is not available. An available work has no label.",
    currencyQ: "What currency are the prices?",
    currencyA: "Ethiopian birr.",
    commissionQ: "Can I commission a piece?",
    commissionA: "Yes. Custom Art is a request. It is not an order and it does not take payment.",
  },
  privacy: {
    title: "Privacy",
    p1: "An enquiry stores your name, email, phone if you give one, and the message. If the message is about a work, the work is stored with it. News is sent only when you tick the box.",
    p2: "Ahati does not take card numbers. Staff sign-in is separate from the public catalogue.",
  },
  terms: {
    title: "Terms",
    p1: "A price on a work is the gallery’s figure in Ethiopian birr. Sending an enquiry does not reserve the work and does not complete a purchase. A work marked Sold is not available.",
    p2: "A custom-art request is a message to the gallery. It does not start an order.",
  },
  catalogue: {
    explore: "Explore",
    search: "Search artwork",
    alphabet: "Alphabet",
  },
  work: {
    enquire: "Enquire about this work",
    note: "Your message goes to the gallery. You can also call.",
  },
  form: {
    name: "Name",
    email: "Email",
    phone: "Phone",
    artist: "Artist",
    noArtist: "No particular artist",
    message: "Message",
    news: "Send occasional news. Leave this off if you only want a reply about this message.",
    send: "Send",
    sending: "Sending",
    sent: "The gallery has your message.",
    needName: "Enter your name.",
    needEmail: "Enter a valid email.",
    needMessage: "Write a short message, at least a sentence.",
    needWork: "Choose a work to enquire about.",
    rate: "That email has sent several messages. Try again in a little while.",
    fail: "The message could not be saved. Try again.",
    unavailable: "The gallery cannot take messages yet.",
    bad: "This form could not be sent.",
  },
};

export type Dictionary = typeof en;

const am: Dictionary = {
  language: "ቋንቋ",
  openMenu: "ምናሌ ክፈት",
  closeMenu: "ምናሌ ዝጋ",
  back: "ተመለስ",
  close: "ዝጋ",
  sold: "ተሽጧል",
  artistUnknown: "አርቲስቱ አልታወቀም",
  empty: "በዚህ የካታሎግ ክፍል እስካሁን የታተመ ነገር የለም።",
  loadingArtist: "አርቲስቱ በመጫን ላይ…",
  loadingWork: "ስራው በመጫን ላይ…",
  loadingCatalogue: "ካታሎጉ በመጫን ላይ…",
  worksCount: "{count} ስራዎች",
  slide: "ስላይድ {n} አሳይ",
  nav: {
    categories: "ምድቦች",
    artists: "አርቲስቶች",
    custom: "ብጁ ስራ",
    info: "መረጃ",
    enquire: "ጠይቅ",
    about: "ስለ እኛ",
    contact: "አግኙን",
    shipping: "መላኪያ",
    faq: "ጥያቄዎች",
    privacy: "ግላዊነት",
    terms: "ውሎች",
  },
  categories: {
    paintings: "ሥዕሎች",
    paper: "በወረቀት ላይ",
    photography: "ፎቶግራፍ",
    sculpture: "ቅርጻቅርጽ",
    prints: "ህትመቶች",
  },
  home: {
    arrivals: "አዲስ የመጡ",
    artists: "አርቲስቶች",
    custom: "ብጁ ስራ",
    customBody: "አርቲስት ይምረጡ እና ጥያቄ ይላኩ። ጋለሪው መልዕክቱን ይይዛል። ኮሚሽን ትዕዛዝ አይደለም።",
    request: "ስራ ይጠይቁ",
    heroKicker: "ጋለሪው",
  },
  footer: {
    writeTitle: "ለጋለሪው ይጻፉ",
    writeBody: "ስራ የሚገዛው ለጋለሪው በመጻፍ ወይም በመደወል ነው። መልዕክቱ ጋለሪው እንዲያነብ ይቆያል።",
    blurb: "ለኦሪጅናል ስራ የተዘጋጀ ጋለሪ።",
    catalogue: "ካታሎግ",
    contact: "አግኙን",
    info: "መረጃ",
  },
  about: {
    title: "ስለ እኛ",
    p1: "አሃቲ ለኦሪጅናል ስራ የተዘጋጀ ጋለሪ ነው። ካታሎጉን ያለ መለያ ማየት ይችላሉ። ዋጋዎች በኢትዮጵያ ብር ናቸው።",
    p2: "በስራ ላይ ፍላጎት ለጋለሪው የሚላክ መልዕክት ነው። ሰራተኞች አርቲስቶችን እና ስራዎችን ከዴስኩ ያትማሉ፣ ማን እንዳተመም ይመዘግባሉ።",
  },
  contact: {
    title: "አግኙን",
    lead: "ስለ ስራ፣ ጉብኝት ወይም ሌላ ነገር ይጻፉ። ጋለሪውን መደወልም ይችላሉ።",
  },
  custom: {
    title: "ብጁ ስራ",
    lead: "ጥያቄው አርቲስቱን እና የሚፈልጉትን ስራ ይገልጻል። ምንም አያረጋግጥም፣ ክፍያም አይወስድም። ጋለሪው ከዴስኩ ያነበዋል።",
  },
  shipping: {
    title: "መላኪያ",
    body: "መላኪያ ከጠየቁ በኋላ ከጋለሪው ጋር ይዘጋጃል። ካታሎጉ የመላኪያ ክፍያ አይሰበስብም። ስራው የት እንደሚሄድ ይንገሩን፣ ጋለሪውም ተግባራዊ ዝርዝር ይመልሳል።",
  },
  faq: {
    title: "ጥያቄዎች",
    buyQ: "ስራ እንዴት እገዛለሁ?",
    buyA: "ስራውን ይክፈቱ እና መልዕክት ይላኩ። ጋለሪው ከዴስኩ ያነበዋል እና ይመልስልዎታል።",
    soldQ: "አንዳንድ ስራዎች ለምን ተሽጧል ይላሉ?",
    soldA: "ተሽጧል ማለት ስራው አይገኝም ማለት ነው። የሚገኝ ስራ ምልክት የለውም።",
    currencyQ: "ዋጋዎቹ በምን ገንዘብ ናቸው?",
    currencyA: "በኢትዮጵያ ብር።",
    commissionQ: "ስራ ማዘዝ እችላለሁ?",
    commissionA: "አዎ። ብጁ ስራ ጥያቄ ነው። ትዕዛዝ አይደለም፣ ክፍያም አይወስድም።",
  },
  privacy: {
    title: "ግላዊነት",
    p1: "ጥያቄ ስምዎን፣ ኢሜይልዎን፣ ስልክ ከሰጡ እና መልዕክቱን ያስቀምጣል። መልዕክቱ ስለ ስራ ከሆነ ስራውም አብሮ ይቀመጣል። ዜና የሚላከው ሳጥኑን ሲምረጡ ብቻ ነው።",
    p2: "አሃቲ የካርድ ቁጥር አይወስድም። የሰራተኛ መግቢያ ከህዝብ ካታሎግ የተለየ ነው።",
  },
  terms: {
    title: "ውሎች",
    p1: "በስራ ላይ ያለው ዋጋ የጋለሪው አሃዝ በኢትዮጵያ ብር ነው። ጥያቄ መላክ ስራውን አያስይዝም፣ ግዢም አያጠናቅቅም። ተሽጧል የተባለ ስራ አይገኝም።",
    p2: "የብጁ ስራ ጥያቄ ለጋለሪው የሚላክ መልዕክት ነው። ትዕዛዝ አይጀምርም።",
  },
  catalogue: {
    explore: "ያስሱ",
    search: "ስራ ፈልግ",
    alphabet: "ፊደል",
  },
  work: {
    enquire: "ስለዚህ ስራ ይጠይቁ",
    note: "መልዕክትዎ ወደ ጋለሪው ይሄዳል። መደወልም ይችላሉ።",
  },
  form: {
    name: "ስም",
    email: "ኢሜይል",
    phone: "ስልክ",
    artist: "አርቲስት",
    noArtist: "የተወሰነ አርቲስት የለም",
    message: "መልዕክት",
    news: "አልፎ አልፎ ዜና ይላክ። ስለዚህ መልዕክት ብቻ መልስ ከፈለጉ ይህን ይተውት።",
    send: "ላክ",
    sending: "በመላክ ላይ",
    sent: "ጋለሪው መልዕክትዎን ተቀብሏል።",
    needName: "ስምዎን ያስገቡ።",
    needEmail: "ትክክለኛ ኢሜይል ያስገቡ።",
    needMessage: "ቢያንስ አንድ ዓረፍተ ነገር ይጻፉ።",
    needWork: "ስለ የትኛው ስራ እንደሆነ ይምረጡ።",
    rate: "ይህ ኢሜይል ብዙ መልዕክት ልኳል። ትንሽ ቆይተው እንደገና ይሞክሩ።",
    fail: "መልዕክቱ አልተቀመጠም። እንደገና ይሞክሩ።",
    unavailable: "ጋለሪው እስካሁን መልዕክት መቀበል አይችልም።",
    bad: "ይህ ቅጽ መላክ አልተቻለም።",
  },
};

const om: Dictionary = {
  language: "Afaan",
  openMenu: "Baafata bani",
  closeMenu: "Baafata cufi",
  back: "Duubatti",
  close: "Cufi",
  sold: "Gurgurameera",
  artistUnknown: "Artistoonni hin beekamne",
  empty: "Kutaa kaataaloogii kana keessatti ammatti wanti maxxanfame hin jiru.",
  loadingArtist: "Artistii fe'aa jira…",
  loadingWork: "Hojii fe'aa jira…",
  loadingCatalogue: "Kaataaloogii fe'aa jira…",
  worksCount: "hojii {count}",
  slide: "Suuraa {n} agarsiisi",
  nav: {
    categories: "Ramaddiiwwan",
    artists: "Artistoota",
    custom: "Hojii addaa",
    info: "Odeeffannoo",
    enquire: "Gaafadhu",
    about: "Waa'ee",
    contact: "Quunnamtii",
    shipping: "Geejjiba",
    faq: "Gaaffilee",
    privacy: "Iccitii",
    terms: "Haala",
  },
  categories: {
    paintings: "Fakkiiwwan",
    paper: "Hojii waraqaa",
    photography: "Suuraa",
    sculpture: "Bocaa",
    prints: "Maxxansa",
  },
  home: {
    arrivals: "Kan haaraa dhufe",
    artists: "Artistoota",
    custom: "Hojii addaa",
    customBody: "Artistii filadhuutii gaaffii ergi. Galeriin ergaa ni qabata. Koomishiniin ajaja miti.",
    request: "Hojii gaafadhu",
    heroKicker: "Galerii",
  },
  footer: {
    writeTitle: "Galeriitti barreessi",
    writeBody: "Hojii bitachuun galeriitti barreessuu yookiin bilbiluudha. Ergaan galeriin akka dubbisuuf ni tura.",
    blurb: "Galerii hojii jalqabaati.",
    catalogue: "Kaataaloogii",
    contact: "Quunnamtii",
    info: "Odeeffannoo",
  },
  about: {
    title: "Waa'ee",
    p1: "Ahatiin galerii hojii jalqabaati. Kaataaloogii akkaawuntii malee ilaaluu dandeessu. Gatiin birrii Itoophiyaati.",
    p2: "Fedhiin hojii irratti ergaa galeriitti. Hojjettoonni artistootaa fi hojiiwwan deeskii irraa maxxansu, eenyu akka maxxanse ni galmeessu.",
  },
  contact: {
    title: "Quunnamtii",
    lead: "Waa'ee hojii, daawwannaa, yookiin kan biraa barreessi. Galerii bilbiluu dandeessa.",
  },
  custom: {
    title: "Hojii addaa",
    lead: "Gaaffiin artistii fi hojii yaadde maqaa baasa. Wanti hin mirkaneessu, kaffaltii hin fudhatu. Galeriin deeskii irraa ni dubbisa.",
  },
  shipping: {
    title: "Geejjiba",
    body: "Geejjibni erga gaafattee booda galerii waliin qophaa'a. Kaataaloogiin kaffaltii geejjibaa hin sassabu. Hojichi eessa akka deemu nutti himi, galeriin bal'ina hojii ni deebisa.",
  },
  faq: {
    title: "Gaaffilee",
    buyQ: "Hojii akkamittan bitadha?",
    buyA: "Hojii baniitii ergaa ergi. Galeriin deeskii irraa dubbisee siif deebisa.",
    soldQ: "Hojii tokko tokko maaliif Gurgurameera jedha?",
    soldA: "Gurgurameera jechuun hojiin sun hin jiru jechuudha. Hojii jiru mallattoo hin qabu.",
    currencyQ: "Gatiin maallaqa kamii?",
    currencyA: "Birrii Itoophiyaa.",
    commissionQ: "Hojii ajajuu danda'aa?",
    commissionA: "Eeyyee. Hojii addaa gaaffiidha. Ajaja miti, kaffaltii hin fudhatu.",
  },
  privacy: {
    title: "Iccitii",
    p1: "Gaaffiin maqaa, imeelii, bilbila yoo kennite, fi ergaa kuusa. Ergaan waa'ee hojii yoo ta'e, hojiin sun waliin ni kuufama. Oduun yoo sanduuqa filatte qofa ni ergama.",
    p2: "Ahatiin lakkoofsa kaardii hin fudhatu. Seensa hojjettootaa kaataaloogii ummataa irraa adda.",
  },
  terms: {
    title: "Haala",
    p1: "Gatiin hojii irratti lakkoofsa galerii birrii Itoophiyaati. Gaaffii erguun hojii hin qabatu, bittaa hin xumuru. Hojii Gurgurameera jedhame hin jiru.",
    p2: "Gaaffiin hojii addaa ergaa galeriiti. Ajaja hin jalqabsiisu.",
  },
  catalogue: {
    explore: "Sakatta'i",
    search: "Hojii barbaadi",
    alphabet: "Qubee",
  },
  work: {
    enquire: "Waa'ee hojii kanaa gaafadhu",
    note: "Ergaan kee galerii bira deemaa. Bilbiluus ni dandeessa.",
  },
  form: {
    name: "Maqaa",
    email: "Imeelii",
    phone: "Bilbila",
    artist: "Artistii",
    noArtist: "Artistii addaa hin jiru",
    message: "Ergaa",
    news: "Yeroo yeroon oduu ergi. Waa'ee ergaa kanaa qofa deebii yoo barbaadde kana dhiisi.",
    send: "Ergi",
    sending: "Ergamaa jira",
    sent: "Galeriin ergaa kee fudhateera.",
    needName: "Maqaa kee galchi.",
    needEmail: "Imeelii sirrii galchi.",
    needMessage: "Yoo xiqqaate hima tokko barreessi.",
    needWork: "Hojii kam irratti akka gaafattu filadhu.",
    rate: "Imeeliin kun ergaa hedduu ergeera. Yeroo muraasa booda deebi'ii yaali.",
    fail: "Ergaan hin kuufamne. Irra deebi'ii yaali.",
    unavailable: "Galeriin ammatti ergaa fudhachuu hin danda'u.",
    bad: "Unni kun ergamuu hin dandeenye.",
  },
};

const ti: Dictionary = {
  language: "ቋንቋ",
  openMenu: "መምረጺ ክፈት",
  closeMenu: "መምረጺ ዕጸው",
  back: "ተመለስ",
  close: "ዕጸው",
  sold: "ተሸይጡ",
  artistUnknown: "እቲ ስነ ጥበባዊ ኣይተፈልጠን",
  empty: "ኣብዚ ክፋል ካታሎግ ክሳብ ሕጂ ዝተሓትመ ነገር የለን።",
  loadingArtist: "እቲ ስነ ጥበባዊ ይጽዕን ኣሎ…",
  loadingWork: "እቲ ስራሕ ይጽዕን ኣሎ…",
  loadingCatalogue: "እቲ ካታሎግ ይጽዕን ኣሎ…",
  worksCount: "{count} ስራሕቲ",
  slide: "ስላይድ {n} ኣርኢ",
  nav: {
    categories: "ምድባት",
    artists: "ስነ ጥበባውያን",
    custom: "ፍሉይ ስራሕ",
    info: "ሓበሬታ",
    enquire: "ሕተት",
    about: "ብዛዕባ",
    contact: "ርክብ",
    shipping: "ምልኣኽ",
    faq: "ሕቶታት",
    privacy: "ምስጢርነት",
    terms: "ቅዋማት",
  },
  categories: {
    paintings: "ስእልታት",
    paper: "ስራሕ ወረቐት",
    photography: "ፎቶ",
    sculpture: "ቅርጽታት",
    prints: "ህትመታት",
  },
  home: {
    arrivals: "ሓደሽቲ ዝመጹ",
    artists: "ስነ ጥበባውያን",
    custom: "ፍሉይ ስራሕ",
    customBody: "ስነ ጥበባዊ ምረጽ እሞ ሕቶ ስደድ። እቲ ጋለሪ ነቲ መልእኽቲ ይዕቅቦ። ኮሚሽን ትእዛዝ ኣይኰነን።",
    request: "ስራሕ ሕተት",
    heroKicker: "ጋለሪ",
  },
  footer: {
    writeTitle: "ናብ ጋለሪ ጽሓፍ",
    writeBody: "ስራሕ ብምጽሓፍ ወይ ብምድዋል ናብ ጋለሪ እዩ ዝዕደግ። እቲ መልእኽቲ እቲ ጋለሪ ክንብቦ ይቕመጥ።",
    blurb: "ንኦሪጅናል ስራሕ ዝተዳለወ ጋለሪ።",
    catalogue: "ካታሎግ",
    contact: "ርክብ",
    info: "ሓበሬታ",
  },
  about: {
    title: "ብዛዕባ",
    p1: "ኣሓቲ ንኦሪጅናል ስራሕ ዝተዳለወ ጋለሪ እዩ። ነቲ ካታሎግ ብዘይ ኣካውንት ክትርኢ ትኽእል። ዋጋታት ብብር ኢትዮጵያ እዮም።",
    p2: "ተገዳስነት ኣብ ስራሕ ናብ ጋለሪ ዝለኣኽ መልእኽቲ እዩ። ሰራሕተኛታት ካብ ዴስክ ስነ ጥበባውያንን ስራሕትን የሕትሙ፣ መን ከም ዘሕተመ እውን ይምዝግቡ።",
  },
  contact: {
    title: "ርክብ",
    lead: "ብዛዕባ ስራሕ፣ ምብጻሕ፣ ወይ ካልእ ጽሓፍ። ነቲ ጋለሪ ክትድውል እውን ትኽእል።",
  },
  custom: {
    title: "ፍሉይ ስራሕ",
    lead: "ሕቶ ነቲ ስነ ጥበባዊን ነቲ እትደልዮ ስራሕን ይገልጽ። ዝኾነ ኣየረጋግጽን፣ ክፍሊት ኣይወስድን። እቲ ጋለሪ ካብ ዴስክ የንብቦ።",
  },
  shipping: {
    title: "ምልኣኽ",
    body: "ምልኣኽ ምስ ሓተትካ ምስ ጋለሪ ይስርዕ። እቲ ካታሎግ ክፍሊት ምልኣኽ ኣይእክብን። እቲ ስራሕ ናበይ ከም ዝኸይድ ንገረና፣ እቲ ጋለሪ እውን ተግባራዊ ዝርዝር ይመልስ።",
  },
  faq: {
    title: "ሕቶታት",
    buyQ: "ስራሕ ብኸመይ እዕድግ?",
    buyA: "ነቲ ስራሕ ክፈት እሞ መልእኽቲ ስደድ። እቲ ጋለሪ ካብ ዴስክ የንብቦ እሞ ይምለሰልካ።",
    soldQ: "ገለ ስራሕቲ ስለምንታይ ተሸይጡ ይብሉ?",
    soldA: "ተሸይጡ ማለት እቲ ስራሕ ኣይርከብን ማለት እዩ። ዝርከብ ስራሕ መለለዪ የብሉን።",
    currencyQ: "ዋጋታት ብኣየናይ ባጤራ እዮም?",
    currencyA: "ብብር ኢትዮጵያ።",
    commissionQ: "ስራሕ ክእዝዝ ይኽእል ድየ?",
    commissionA: "እወ። ፍሉይ ስራሕ ሕቶ እዩ። ትእዛዝ ኣይኰነን፣ ክፍሊት ኣይወስድን።",
  },
  privacy: {
    title: "ምስጢርነት",
    p1: "ሕቶ ስምኻ፣ ኢመይልካ፣ ተሌፎን እንተ ሂብካ፣ ከምኡውን ነቲ መልእኽቲ የቕምጦ። እቲ መልእኽቲ ብዛዕባ ስራሕ እንተኾይኑ፣ እቲ ስራሕ እውን ምሳኡ ይቕመጥ። ዜና ነቲ ሳጹን ምስ መረጽካ ጥራይ እዩ ዝለኣኽ።",
    p2: "ኣሓቲ ቁጽሪ ካርዲ ኣይወስድን። ምእታው ሰራሕተኛ ካብ ህዝባዊ ካታሎግ ፈላሊ እዩ።",
  },
  terms: {
    title: "ቅዋማት",
    p1: "ዋጋ ኣብ ስራሕ እቲ ናይ ጋለሪ ቁጽሪ ብብር ኢትዮጵያ እዩ። ሕቶ ምልኣኽ ነቲ ስራሕ ኣየዕቅቦን፣ ዕድጊ ኣየዛጽእን። ተሸይጡ ዝተባህለ ስራሕ ኣይርከብን።",
    p2: "ሕቶ ፍሉይ ስራሕ ናብ ጋለሪ ዝለኣኽ መልእኽቲ እዩ። ትእዛዝ ኣይጅምርን።",
  },
  catalogue: {
    explore: "ድለ",
    search: "ስራሕ ድለ",
    alphabet: "ፊደል",
  },
  work: {
    enquire: "ብዛዕባ እዚ ስራሕ ሕተት",
    note: "መልእኽትኻ ናብ ጋለሪ ይኸይድ። ክትድውል እውን ትኽእል።",
  },
  form: {
    name: "ስም",
    email: "ኢመይል",
    phone: "ተሌፎን",
    artist: "ስነ ጥበባዊ",
    noArtist: "ፍሉይ ስነ ጥበባዊ የለን",
    message: "መልእኽቲ",
    news: "ሓድሓደ ግዜ ዜና ይልኣኽ። ብዛዕባ እዚ መልእኽቲ ጥራይ መልሲ እንተ ደሊኻ እዚ ግደፎ።",
    send: "ስደድ",
    sending: "ይስደድ ኣሎ",
    sent: "እቲ ጋለሪ መልእኽትኻ ተቐቢሉ።",
    needName: "ስምኻ ኣእቱ።",
    needEmail: "ቅኑዕ ኢመይል ኣእቱ።",
    needMessage: "እንተወሓደ ሓደ ሓረግ ጽሓፍ።",
    needWork: "ብዛዕባ ኣየናይ ስራሕ ከም ትሕተት ምረጽ።",
    rate: "እዚ ኢመይል ብዙሕ መልእኽቲ ሰዲዱ። ድሕሪ ቁሩብ እንደገና ፈትን።",
    fail: "እቲ መልእኽቲ ኣይተቐመጠን። እንደገና ፈትን።",
    unavailable: "እቲ ጋለሪ ክሳብ ሕጂ መልእኽቲ ክቕበል ኣይክእልን።",
    bad: "እዚ ቅጥዒ ክስደድ ኣይከኣለን።",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, am, om, ti };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function categoryLabel(dict: Dictionary, slug: string, fallback: string): string {
  return slug in dict.categories ? dict.categories[slug as keyof Dictionary["categories"]] : fallback;
}

export function formatWorksCount(locale: Locale, count: number): string {
  if (locale === "en") return count === 1 ? "1 work" : `${count} works`;
  return getDictionary(locale).worksCount.replace("{count}", String(count));
}
