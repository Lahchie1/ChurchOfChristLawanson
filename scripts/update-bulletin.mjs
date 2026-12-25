import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pdfParse = require("./node_modules/pdf-parse/lib/pdf-parse.js");

const WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycby59-kv14rD3lhbZ7M1WT-DYws8HS8Puzot35-E0-FklLgS87HcojE664ph9D_sPfO0/exec";

const DATA_PATH = path.resolve(process.cwd(), "src/data/bulletin-data.json");

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const TITLE_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getOrdinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function getLagosDate(baseDate = new Date()) {
  // Africa/Lagos is fixed UTC+1 (no DST)
  const utcMs = baseDate.getTime() + baseDate.getTimezoneOffset() * 60000;
  return new Date(utcMs + 60 * 60000);
}

function getMostRecentSunday(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - d.getDay());
  return d;
}

function formatBulletinFileName(date) {
  return `Church Bulletin - ${getOrdinal(date.getDate())} ${MONTHS[date.getMonth()]} ${date.getFullYear()}.pdf`;
}

function normalizeSpace(str) {
  return str.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
}

function cleanLines(text) {
  return text
    .split(/\r?\n/)
    .map((l) => normalizeSpace(l))
    .filter((l) => l.length > 0 && l !== ".");
}

function formatShortDate(dayNum, monthName, year) {
  const idx = MONTHS.findIndex((m) =>
    m.toLowerCase().startsWith(monthName.slice(0, 3).toLowerCase())
  );
  if (idx === -1) return `${monthName} ${dayNum}, ${year}`;
  return `${TITLE_MONTHS[idx]} ${Number(dayNum)}, ${year}`;
}

function parseQuarterTheme(text) {
  const m = text.match(
    /THEME\s+FOR\s+\d+\s*(?:ST|ND|RD|TH)?\s*QUARTER\s+\d{4}\s+([^\n:]+?)(?::|\n)/i
  );
  if (!m) return null;
  return normalizeSpace(m[1]);
}

function parseThoughtForTheWeek(lines) {
  // Thought lines appear between the scripture line (Rom. 12:2...) and "Keep trusting in God" or "OTHER INFORMATION"
  const scriptureIdx = lines.findIndex((l) =>
    /Rom\.\s*12:2|Philippians\s*4:8|Eph\.\s*5:15/i.test(l)
  );
  const keepIdx = lines.findIndex((l, i) =>
    i > (scriptureIdx >= 0 ? scriptureIdx : 0) &&
    /^Keep\s+trusting\s+in\s+God/i.test(l)
  );

  if (scriptureIdx !== -1 && keepIdx !== -1 && keepIdx > scriptureIdx) {
    const bodyLines = lines
      .slice(scriptureIdx + 1, keepIdx)
      .filter((l) => !/^THOUGHT FOR THE WEEK$/i.test(l));
    if (bodyLines.length > 0) {
      let quote = bodyLines.join(". ").replace(/\.\s*\./g, ".");
      // Join softly if lines look like sentences without trailing punctuation
      quote = bodyLines
        .map((l, idx) => {
          if (/[.!?]$/.test(l)) return l;
          return idx === bodyLines.length - 1 ? `${l}.` : l;
        })
        .join(" ");
      quote = quote.replace(/\s+/g, " ").trim();
      return {
        quote,
        cite: lines[keepIdx],
      };
    }
  }
  return null;
}

function parseScheduleRows(sectionText, defaultTitle) {
  // Join broken superscript ordinals like "6\nth\nDecember 2026"
  const normalized = sectionText
    .replace(/(\d+)\s*\n\s*(st|nd|rd|th)\s*\n\s*([A-Za-z]+\s+\d{4})/gi, "$1$2 $3")
    .replace(/(\d+)\s*\n\s*(st|nd|rd|th)\b/gi, "$1$2")
    .replace(/\r?\n/g, " ");

  const rowRegex =
    /(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})\s+(.+?)\s+(\d{1,2}[:.]\d{2}\s*(?:am|pm)\s*[-–]\s*\d{1,2}[:.]\d{2}\s*(?:am|pm))/gi;

  const rows = [];
  let match;
  while ((match = rowRegex.exec(normalized)) !== null) {
    const [, day, month, year, person, time] = match;
    rows.push({
      date: formatShortDate(day, month, year),
      person: normalizeSpace(person),
      time: normalizeSpace(time)
        .replace(/\./g, ":")
        .replace(/am/gi, "AM")
        .replace(/pm/gi, "PM"),
      program: defaultTitle,
    });
  }
  return rows;
}

function parseTeachingSchedule(text) {
  const m = text.match(
    /TEACHING\s+PROGRAM\s+FOR\s+(QUARTER\s+\d+)[^\n]*\n([\s\S]*?)SERMON\/TOPICS\s+FOR/i
  );
  if (!m) return null;
  const quarterLabel = `${m[1].replace(/\b\w/g, (c) => c.toUpperCase()).replace(/Quarter/i, "Quarter")} Teaching Program`;
  const rows = parseScheduleRows(m[2], quarterLabel);
  if (rows.length === 0) return null;
  return rows.map((r) => ({
    date: r.date,
    program: /youth week/i.test(r.person) ? "Youth Week" : quarterLabel,
    teacher: /youth week/i.test(r.person) ? "Youth Week" : r.person,
    time: r.time,
  }));
}

function parseSermonSchedule(text, quarterTheme) {
  const m = text.match(
    /SERMON\/TOPICS\s+FOR\s+QUARTER[^\n]*[\s\S]*?Time\s+Duration([\s\S]*?)CHILDREN'S\s+CLASS\s+TEACHERS/i
  );
  if (!m) return null;
  const rows = parseScheduleRows(m[1], quarterTheme || "Sunday Sermon");
  if (rows.length === 0) return null;
  return rows.map((r) => ({
    date: r.date,
    title: r.program,
    speaker: r.person,
    scripture: r.time,
  }));
}

function parseNumberedEvents(text) {
  const m = text.match(
    /EVENTS\/MATTERS\s+TO\s+REMEMBER([\s\S]*?)LEADERS\/PROGRAM/i
  );
  if (!m) return [];
  const block = m[1].replace(/\r?\n/g, " ");
  const items = [];
  const itemRegex = /(?:^|\s)(\d{1,2})\.\s+([\s\S]*?)(?=(?:\s\d{1,2}\.\s)|$)/g;
  let match;
  while ((match = itemRegex.exec(block)) !== null) {
    items.push(normalizeSpace(match[2]));
  }
  return items;
}

function extractUpcomingEvents(numberedItems, fallbackEvents) {
  const events = [];
  const imageCycle = [
    { image: "/assets/Images/youth fellowship.png", alt: "Church Event" },
    { image: "/assets/Images/sisters-retreat.png", alt: "Fellowship Event" },
    { image: "/assets/Images/evangelism-outreach.png", alt: "Church Program" },
  ];

  for (const item of numberedItems) {
    // Look for items with an explicit date like "24th to Thurs. 31st", "Sat. 26th December 2026", "Sunday, 3rd January 2026"
    const dateMatch = item.match(
      /(\d{1,2})(?:st|nd|rd|th)?\s+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)/i
    );
    if (!dateMatch) continue;
    // Skip quarterly preacher support far in future or generic recurring items unless Thanksgiving/Wedding/Youth Week
    if (/quarterly support/i.test(item)) continue;

    const day = dateMatch[1].padStart(2, "0");
    const mIdx = MONTHS.findIndex((mo) =>
      mo.toLowerCase().startsWith(dateMatch[2].slice(0, 3).toLowerCase())
    );
    const month = mIdx >= 0 ? SHORT_MONTHS[mIdx] : "DEC";

    let title = item.split(".")[0].trim();
    if (/wedding of/i.test(item)) {
      const w = item.match(/wedding of\s+([^w]+?)\s+will hold/i);
      title = w ? `Wedding: ${normalizeSpace(w[1])}` : "Church Wedding";
    } else if (/thanksgiving/i.test(item)) {
      title = "Thanksgiving Service";
    } else if (/youth week/i.test(item)) {
      title = "Youth Week";
    } else if (title.length > 55) {
      title = `${title.slice(0, 52)}...`;
    }

    const icon = imageCycle[events.length % imageCycle.length];
    events.push({
      month,
      day,
      title,
      location: item.length > 75 ? `${item.slice(0, 72)}...` : item,
      image: icon.image,
      alt: icon.alt,
    });
    if (events.length >= 3) break;
  }

  return events.length > 0 ? events : fallbackEvents;
}

function parseImportantNotes(text, fallbackNotes) {
  const m = text.match(/Note:\s*([\s\S]*?)EVENTS\/MATTERS\s+TO\s+REMEMBER/i);
  if (!m) return fallbackNotes;
  const bullets = m[1]
    .split(/|•/)
    .map((b) => normalizeSpace(b))
    .filter((b) => b.length > 8);

  if (bullets.length === 0) return fallbackNotes;

  const grouped = [];
  for (let i = 0; i < Math.min(4, bullets.length); i++) {
    const body = bullets[i].replace(/\s*\.\s*\.\s*$/, ".").trim();
    let title = "Congregation Reminder";
    if (/finance|transfer/i.test(body)) title = "Finance & Transfers";
    else if (/football|compound|children/i.test(body)) title = "Compound Etiquette";
    else if (/medical|health/i.test(body)) title = "Health Ministry";
    else if (/phone|silent|visitor|sunday school/i.test(body)) title = "Worship Etiquette";
    else if (/property/i.test(body)) title = "Church Property";
    else if (/live streaming/i.test(body)) title = "Live Streaming";
    grouped.push({ title, body });
  }
  return grouped;
}

async function fetchPdfBufferFromWebApp(fileName) {
  const res = await fetch(`${WEB_APP_URL}?name=${encodeURIComponent(fileName)}`);
  const driveUrl = (await res.text()).trim();
  if (!driveUrl.startsWith("http")) {
    return null;
  }
  const match = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
  const downloadUrl = match
    ? `https://drive.google.com/uc?export=download&id=${match[1]}`
    : driveUrl;

  const pdfRes = await fetch(downloadUrl);
  if (!pdfRes.ok) {
    throw new Error(`Failed to download PDF (${pdfRes.status}): ${downloadUrl}`);
  }
  const arrayBuf = await pdfRes.arrayBuffer();
  return Buffer.from(arrayBuf);
}

async function main() {
  const args = process.argv.slice(2);
  const pdfIdx = args.indexOf("--pdf");
  const dateIdx = args.indexOf("--date");

  const existing = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));

  let pdfBuffer = null;
  let bulletinName = existing.lastUpdatedBulletin;

  if (pdfIdx !== -1 && args[pdfIdx + 1]) {
    const localPdf = path.resolve(args[pdfIdx + 1]);
    pdfBuffer = fs.readFileSync(localPdf);
    bulletinName = path.basename(localPdf);
    console.log(`Reading local PDF: ${localPdf}`);
  } else {
    const targetDate =
      dateIdx !== -1 && args[dateIdx + 1]
        ? new Date(args[dateIdx + 1])
        : getMostRecentSunday(getLagosDate());
    bulletinName = formatBulletinFileName(targetDate);
    console.log(`Checking Google Apps Script for: ${bulletinName}`);
    pdfBuffer = await fetchPdfBufferFromWebApp(bulletinName);
    if (!pdfBuffer) {
      console.log(`Bulletin not found yet for "${bulletinName}". Keeping existing data.`);
      return;
    }
  }

  const parsed = await pdfParse(pdfBuffer);
  const text = parsed.text || "";
  const lines = cleanLines(text);

  const quarterTheme = parseQuarterTheme(text) || existing.quarterTheme;
  const thought = parseThoughtForTheWeek(lines) || existing.thoughtForTheWeek;
  const teachingSchedule = parseTeachingSchedule(text) || existing.teachingSchedule;
  const sermonSchedule =
    parseSermonSchedule(text, quarterTheme) || existing.sermonSchedule;
  const numberedEvents = parseNumberedEvents(text);
  const upcomingEvents = extractUpcomingEvents(
    numberedEvents,
    existing.upcomingEvents
  );
  const importantNotes = parseImportantNotes(text, existing.importantNotes);

  const updated = {
    lastUpdatedBulletin: bulletinName,
    quarterTheme,
    thoughtForTheWeek: thought,
    upcomingEvents,
    sermonSchedule,
    teachingSchedule,
    importantNotes,
  };

  fs.writeFileSync(DATA_PATH, `${JSON.stringify(updated, null, 2)}\n`, "utf-8");
  console.log(`Updated ${DATA_PATH} from "${bulletinName}".`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
