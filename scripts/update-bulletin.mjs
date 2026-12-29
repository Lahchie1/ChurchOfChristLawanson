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
  const scriptureIdx = lines.findIndex((l) =>
    /Rom\.\s*12:2|Philippians\s*4:8|Eph\.\s*5:15/i.test(l)
  );
  const otherInfoIdx = lines.findIndex(
    (l, i) => i > (scriptureIdx >= 0 ? scriptureIdx : 0) && /^OTHER\s+INFORMATION$/i.test(l)
  );

  if (scriptureIdx === -1) return null;
  const endLimit = otherInfoIdx !== -1 ? otherInfoIdx : Math.min(lines.length, scriptureIdx + 15);
  const candidateLines = lines
    .slice(scriptureIdx + 1, endLimit)
    .filter((l) => !/^THOUGHT FOR THE WEEK$/i.test(l));

  if (candidateLines.length === 0) return null;

  let cite = "Keep trusting in God";
  const keepIdx = candidateLines.findIndex((l) => /^Keep\s+trusting\s+in\s+God/i.test(l));
  let bodyLines = candidateLines;

  if (keepIdx !== -1) {
    cite = candidateLines[keepIdx];
    bodyLines = candidateLines.slice(0, keepIdx);
  } else {
    // Strip trailing ALL-CAPS sermon/bulletin title line before OTHER INFORMATION (e.g., "DIVINE ALIGNMENT IN MARRIAGE...")
    while (
      bodyLines.length > 1 &&
      bodyLines[bodyLines.length - 1] === bodyLines[bodyLines.length - 1].toUpperCase() &&
      /[A-Z]{4,}/.test(bodyLines[bodyLines.length - 1])
    ) {
      bodyLines = bodyLines.slice(0, -1);
    }
  }

  if (bodyLines.length === 0) return null;

  const quote = bodyLines
    .map((l, idx) => {
      if (/[.!?]$/.test(l)) return l;
      return idx === bodyLines.length - 1 ? `${l}.` : l;
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  return { quote, cite };
}

function parseScheduleRows(sectionText, defaultTitle) {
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
  const block = m[1].replace(/(\d+)\s*\n\s*(st|nd|rd|th)\b/gi, "$1$2").replace(/\r?\n/g, " ");
  const items = [];
  const itemRegex = /(?:^|\s)(\d{1,2})\.\s+([\s\S]*?)(?=(?:\s\d{1,2}\.\s)|If you are interested in being a member|$)/g;
  let match;
  while ((match = itemRegex.exec(block)) !== null) {
    items.push({ num: match[1], text: normalizeSpace(match[2]) });
  }
  return items;
}

function makeEventTitle(text) {
  if (/wedding of/i.test(text)) {
    const w = text.match(/wedding of\s+(.+?)\s+will hold/i);
    return w ? `Wedding: ${normalizeSpace(w[1])}` : "Church Wedding";
  }
  if (/thanksgiving/i.test(text)) return "Thanksgiving Service";
  if (/youth week/i.test(text)) return "Youth Week 2026";
  if (/preacher.?s\s+family|monthly\s+salary/i.test(text)) return "Preacher's Family Support";
  if (/church\s+projects|2016866362/i.test(text)) return "Church Projects Support";
  if (/sweep/i.test(text)) return "Sisters Sanctuary Sweeping";
  if (/cooperative/i.test(text)) return "Unique Royal Cooperative";
  if (/giving twice/i.test(text)) return "1st & 3rd Sunday Special Giving";
  if (/bus project/i.test(text)) return "Church Bus Project";
  if (/membership number/i.test(text)) return "Membership Number Reminder";
  if (/meet with/i.test(text)) {
    const m = text.match(/meet with\s+(.+?)(?:\s+after|\s+on|\s+at|$)/i);
    return m ? `Church Meeting: ${normalizeSpace(m[1])}` : "Church Meeting";
  }
  if (/guidance and counselling|zonal leaders/i.test(text)) {
    return "Zonal Leaders & Guidance Meeting";
  }
  const firstSentence = text.split(/(?<!Bro|Sis|Mr|Mrs|Dr|Rev|Evang|St|Sat|Sun|Mon|Tue|Wed|Thu|Fri|Jan|Feb|Mar|Apr|Aug|Sep|Oct|Nov|Dec)\.\s+/i)[0].trim();
  return firstSentence.length > 60 ? `${firstSentence.slice(0, 57)}...` : firstSentence;
}

function extractUpcomingEvents(numberedItems, fallbackEvents) {
  if (!numberedItems || numberedItems.length === 0) return fallbackEvents;

  // Items 1-4 are represented in dedicated sections (Finance, Sweeping, Cooperative, Giving).
  // Capture all items from #5 downwards completely without cutting any text.
  const mattersFromFive = numberedItems.filter((entry) => Number(entry.num) >= 5);
  const itemsToUse = mattersFromFive.length > 0 ? mattersFromFive : numberedItems;

  const imageCycle = [
    { image: "/assets/Images/youth fellowship.png", alt: "Church Event" },
    { image: "/assets/Images/sisters-retreat.png", alt: "Fellowship Event" },
    { image: "/assets/Images/evangelism-outreach.png", alt: "Church Program" },
  ];

  return itemsToUse.map((entry, idx) => {
    const item = entry.text;
    const dateMatch = item.match(
      /(\d{1,2})(?:st|nd|rd|th)?\s+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)/i
    );

    let month = "ITEM";
    let day = entry.num.padStart(2, "0");

    if (dateMatch) {
      day = dateMatch[1].padStart(2, "0");
      const mIdx = MONTHS.findIndex((mo) =>
        mo.toLowerCase().startsWith(dateMatch[2].slice(0, 3).toLowerCase())
      );
      if (mIdx >= 0) month = SHORT_MONTHS[mIdx];
    }

    const icon = imageCycle[idx % imageCycle.length];
    return {
      month,
      day,
      title: makeEventTitle(item),
      location: item,
      image: icon.image,
      alt: icon.alt,
    };
  });
}

function parseSweepingGroups(numberedItems, existingSweeping) {
  const sweepItem = (numberedItems || []).find((entry) =>
    /sweep/i.test(entry.text)
  );
  if (!sweepItem) {
    return (
      existingSweeping || {
        activeGroups: [1],
        allActive: false,
        note: "Rotating sweeping duties every Saturday at 6:00 AM",
      }
    );
  }

  const text = sweepItem.text;
  if (/all\s+sisters/i.test(text)) {
    return {
      activeGroups: [1, 2, 3, 4, 5, 6, 7, 8],
      allActive: true,
      note: text,
    };
  }

  const nums = [];
  const groupMatches = text.matchAll(/\b([1-8])\b/g);
  for (const m of groupMatches) {
    const n = Number(m[1]);
    if (n >= 1 && n <= 8 && !nums.includes(n)) {
      nums.push(n);
    }
  }
  // Ignore the time "6am" if "6" was matched as a time rather than a group number
  const timeMatch = text.match(/\b([1-8])\s*(?:am|pm)\b/i);
  const filteredNums =
    timeMatch && nums.length > 1
      ? nums.filter((n) => n !== Number(timeMatch[1]))
      : nums;

  return {
    activeGroups: filteredNums.length > 0 ? filteredNums : [1],
    allActive: false,
    note: text,
  };
}

function parseImportantNotes(text, fallbackNotes) {
  const m = text.match(/Note:\s*([\s\S]*?)EVENTS\/MATTERS\s+TO\s+REMEMBER/i);
  if (!m) return fallbackNotes;
  const bullets = m[1]
    .split(/|•/)
    .map((b) => normalizeSpace(b).replace(/\s*\.\s*\.\s*$/, ".").replace(/^\.\s*/, ""))
    .filter((b) => b.length > 8);

  if (bullets.length === 0) return fallbackNotes;

  return bullets.slice(0, 4).map((body) => {
    let title = "Congregation Reminder";
    if (/finance|transfer/i.test(body)) title = "Finance & Transfers";
    else if (/football|compound|children/i.test(body)) title = "Compound Etiquette";
    else if (/medical|health/i.test(body)) title = "Health Ministry";
    else if (/phone|silent|visitor|sunday school/i.test(body)) title = "Worship Etiquette";
    else if (/property/i.test(body)) title = "Church Property";
    else if (/live streaming/i.test(body)) title = "Live Streaming";
    return { title, body };
  });
}

function abbreviatePeriod(rawPeriod) {
  const abbr = {
    january: "Jan",
    february: "Feb",
    march: "Mar",
    april: "Apr",
    may: "May",
    june: "Jun",
    july: "Jul",
    august: "Aug",
    september: "Sep",
    october: "Oct",
    november: "Nov",
    december: "Dec",
  };
  return normalizeSpace(rawPeriod).replace(
    /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/gi,
    (m) => abbr[m.toLowerCase()] || m
  );
}

function parseChildrenClassTeachers(text, existingTeachers) {
  const m = text.match(
    /CHILDREN'S\s+CLASS\s+TEACHERS\s+FOR\s+([^\n]+)([\s\S]*?)(?=SUNDAY\s+MORNING|TODAY\s*[–-])/i
  );
  if (!m) return existingTeachers;
  const period = abbreviatePeriod(m[1]);
  const block = m[2].replace(/\r?\n/g, " ");

  const classRegex =
    /(Class\s*\d+|Newly\s+Baptized)\s*(?:\(([^)]+)\))?\s+([\s\S]*?)(?=(?:Class\s*\d+\s*\(|Newly\s+Baptized|$))/gi;

  const classes = [];
  let match;
  while ((match = classRegex.exec(block)) !== null) {
    const label = normalizeSpace(match[1]);
    const ages = match[2] ? normalizeSpace(match[2]) : "Newly Baptized";
    const teachersText = normalizeSpace(match[3]);
    if (teachersText) {
      classes.push({ label, ages, teachers: teachersText });
    }
  }

  if (classes.length === 0) return existingTeachers;
  return { period, classes };
}

function parseHealthSchedule(text) {
  const m = text.match(
    /HEALTH\s+(?:MINISTRY\s+)?SCHEDULE[^\n]*\n([\s\S]*?)(?=\n\s*[A-Z]{4,}|$)/i
  );
  if (!m) return [];
  return [];
}

function parseYouthEvents(numberedItems) {
  const youthMatches = (numberedItems || []).filter((entry) =>
    /youth/i.test(entry.text)
  );
  return youthMatches.map((entry) => ({
    title: makeEventTitle(entry.text),
    schedule: "Weekly / Upcoming Bulletin Notice",
    description: entry.text,
  }));
}

function extractField(block, label, stopLabels) {
  const stopPattern = stopLabels.join("|");
  const re = new RegExp(`${label}\\s*:\\s*([\\s\\S]*?)(?=${stopPattern}|$)`, "i");
  const m = block.match(re);
  if (!m) return "";
  return normalizeSpace(m[1]);
}

function parseWeeklyClasses(text, existingClasses) {
  const result = structuredClone(existingClasses || {});

  // 1. Tuesday Sisters' Class
  const sisMatch = text.match(
    /(\d{1,2}\/\d{1,2}\/\d{4})\s+Tuesday\s+Sisters[’']?\s*Class\s+([\d:]+\s*(?:am|pm)\s*[-–]\s*[\d:]+\s*(?:am|pm))([\s\S]*?)(?=\d{1,2}\/\d{1,2}\/\d{4}\s+Wed\.|Wed\.\s*Bible)/i
  );
  if (sisMatch) {
    const [, date, time, rawBody] = sisMatch;
    const body = normalizeSpace(rawBody);
    const stops = ["Moderator\\s*:", "Leader\\s*:", "Opening\\s+Prayer\\s*:", "Closing\\s+Prayer\\s*:"];
    const moderator = extractField(body, "Moderator", stops);
    const leader = extractField(body, "Leader", stops);
    const openingPrayer = extractField(body, "Opening\\s+Prayer", stops);
    const closingPrayer = extractField(body, "Closing\\s+Prayer", stops);

    result.sistersClass = {
      date: normalizeSpace(date),
      time: normalizeSpace(time),
      programme: /YOUTH WEEK PROG/i.test(body) ? "Youth Week Programme" : "",
      moderator: moderator || "TBA",
      leader: leader || "TBA",
      openingPrayer: openingPrayer || "TBA",
      closingPrayer: closingPrayer || "TBA",
    };
  }

  // 2. Wednesday Bible & Song Class
  const wedMatch = text.match(
    /(\d{1,2}\/\d{1,2}\/\d{4})\s+Wed\.\s*Bible\s*&?\s*Song\s*Class\s+([\d:]+\s*(?:am|pm)\s*[-–]\s*[\d:]+\s*(?:am|pm))([\s\S]*?)(?=\d{1,2}\/\d{1,2}\/\d{4}\s+(?:Time\s*:[\s\S]*?)?Thursday)/i
  );
  if (wedMatch) {
    const [, date, time, rawBody] = wedMatch;
    // Strip trailing attendance count like "65"
    const body = normalizeSpace(rawBody).replace(/\s+\d{1,3}\s*$/, "").trim();
    const stops = ["Song\\s+Leader\\s*:", "Leader\\s*:", "Topic\\s*:", "Ushers\\s*:"];
    const songLeader = extractField(body, "Song\\s+Leader", stops);
    const leader = extractField(body, "Leader", stops);
    const topic = extractField(body, "Topic", stops);
    const ushers = extractField(body, "Ushers", stops);

    result.wednesdayClass = {
      date: normalizeSpace(date),
      time: normalizeSpace(time),
      programme: /YOUTH WEEK PROG/i.test(body) ? "Youth Week Programme" : "",
      songLeader: songLeader || "TBA",
      leader: leader || "TBA",
      topic: topic || (/YOUTH WEEK PROG/i.test(body) ? "Youth Week Programme" : "TBA"),
      ushers: ushers || "TBA",
    };
  }

  // 3. Friday Youth Class
  const friMatch = text.match(
    /(\d{1,2}\/\d{1,2}\/\d{4})\s+Friday\s+Youth\s+Class\s+([\d:]+\s*(?:am|pm)\s*[-–]\s*[\d:]+\s*(?:am|pm))([\s\S]*)$/i
  );
  if (friMatch) {
    const [, date, time, rawBody] = friMatch;
    const body = normalizeSpace(rawBody);
    const stops = ["Programme\\s*:", "Moderator\\s*:", "Song\\s+leader\\s*:", "Usher\\s*:", "Time\\s*:"];
    const programme = extractField(body, "Programme", stops);
    const moderator = extractField(body, "Moderator", stops);
    const songLeader = extractField(body, "Song\\s+leader", stops);
    const usher = extractField(body, "Usher", stops);
    const customTime = extractField(body, "Time", stops);

    result.youthClass = {
      date: normalizeSpace(date),
      time: customTime || normalizeSpace(time),
      programme: programme || "Weekly Youth Class",
      moderator: moderator || "TBA",
      songLeader: songLeader || "TBA",
      usher: usher || "TBA",
    };
  }

  return result;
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
  const weeklyClasses = parseWeeklyClasses(text, existing.weeklyClasses);
  const sweepingGroups = parseSweepingGroups(
    numberedEvents,
    existing.sweepingGroups
  );
  const childrenClassTeachers = parseChildrenClassTeachers(
    text,
    existing.childrenClassTeachers
  );
  const healthSchedule = parseHealthSchedule(text);
  const youthEvents = parseYouthEvents(numberedEvents);

  const updated = {
    lastUpdatedBulletin: bulletinName,
    quarterTheme,
    thoughtForTheWeek: thought,
    upcomingEvents,
    sermonSchedule,
    teachingSchedule,
    importantNotes,
    weeklyClasses,
    sweepingGroups,
    childrenClassTeachers,
    healthSchedule,
    youthEvents,
  };

  fs.writeFileSync(DATA_PATH, `${JSON.stringify(updated, null, 2)}\n`, "utf-8");
  console.log(`Updated ${DATA_PATH} from "${bulletinName}".`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
