import {
  parseFlightLogCsv,
  escapeCsvCell,
  FOREFLIGHT_HEADERS,
  type ParsedImportRow as Flight,
} from "./parser";

export const sample = `Date,Aircraft,Class,From,To,Total,PIC,Solo,Dual Received,Night,DayTakeoffs,DayLandingsFullStop,NightTakeoffs,NightLandingsFullStop
2025-05-14,N123AB,ASEL,KAPA,KCOS,1.4,1.4,1.4,0,0,1,1,0,0
2025-05-15,N123AB,ASEL,KCOS,KAPA,1.6,0,0,1.6,0.5,0,0,1,1
2025-05-20,N456CD,AMEL,KAPA,KBJC,1.2,1.2,0,0,0,2,2,0,0`;
export const hours = (tenths: number) => (tenths / 10).toFixed(1);
export const total = (rows: Flight[], key: keyof Flight = "totalTenths") =>
  rows.reduce((sum, row) => sum + Number(row[key]), 0);

export function group(rows: Flight[], key: (r: Flight) => string) {
  const groups = new Map<string, Flight[]>();
  for (const r of rows) {
    const k = key(r);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(r);
  }
  return [...groups.entries()];
}

export function analyze(text: string) {
  if (text.includes("\0") || text.includes("\uFFFD"))
    throw new Error("Export a UTF-8 CSV or tab-separated text file.");
  const { rows, errors } = parseFlightLogCsv(text);
  if (!rows.length)
    throw new Error(
      errors[0]?.message ??
        "No entries found. Include a header and at least one row.",
    );
  const flights = rows.filter((r) => r.totalTenths > 0);
  const byClass = group(flights, (r) => r.categoryClass);
  const tail = (r: Flight) =>
    r.tailNumber?.toUpperCase().replace(/[\s-]/g, "") ?? "";
  const byTail = group(flights, (r) => tail(r) || "Unspecified");
  const matches = group(flights, (r) =>
    JSON.stringify([
      r.dateIso,
      tail(r) ||
        (r.route ? [r.route.toUpperCase(), r.totalTenths] : r.rowNumber),
    ]),
  ).filter(([, list]) => list.length > 1);
  const check = rows.filter(
    (r) =>
      (!r.totalTenths && !r.groundTenths && !r.simTenths) ||
      (r.totalTenths > 0 &&
        (!r.tailNumber ||
          r.categoryClass === "OTHER" ||
          Math.max(
            r.nightTenths,
            r.crossCountryTenths,
            r.actualInstrumentTenths,
            r.simulatedInstrumentTenths,
            r.dualReceivedTenths,
            r.dualGivenTenths,
          ) > r.totalTenths)),
  );
  return { rows, flights, byClass, byTail, matches, errors, check };
}

// Date-only records cannot resolve the exact time at the 90-day boundary.
// Leave that day out rather than suggesting a pilot may carry passengers.
export function recent(rows: Flight[], today: string, night: boolean) {
  const end = Date.parse(today + "T00:00Z");
  const eligible = rows.filter((r) => {
    const age = (end - Date.parse(r.dateIso + "T00:00Z")) / 86400000;
    return (
      age >= 0 && age < 90 && r.totalTenths > 0 && r.categoryClass !== "OTHER"
    );
  });
  return {
    takeoffs:
      total(eligible, "nightTakeoffs") +
      (night ? 0 : total(eligible, "dayTakeoffs")),
    landings:
      total(eligible, "nightLandingsFullStop") +
      (night ? 0 : total(eligible, "dayLandingsFullStop")),
  };
}

export function durationMinutes(input: string) {
  let sum = 0;
  for (const line of input
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean)) {
    const m = /^(\d{1,5}):([0-5]\d)$/.exec(line);
    if (m) sum += (Number(m[1]) * 60 + Number(m[2])) * 10000;
    else if (/^(?:\d{1,5}(?:\.\d{1,4})?|\.\d{1,4})$/.test(line)) {
      const [whole, fraction = ""] = line.split(".");
      sum += (Number(whole) * 10000 + Number(fraction.padEnd(4, "0"))) * 60;
    } else throw new Error("Use durations like 1:30 or 1.5, one per line.");
  }
  return Math.round(sum / 10000);
}

export function nightMinutes(
  out: string,
  back: string,
  dusk: string,
  dawn: string,
) {
  if (
    ![out, back, dusk, dawn].every(
      (s) =>
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s) &&
        Number.isFinite(Date.parse(s + "Z")),
    )
  )
    throw new Error("Enter all four dates and times in UTC.");
  const [a, b, c, d] = [out, back, dusk, dawn].map(
    (s) => Date.parse(s + "Z") / 60000,
  );
  if (a >= b || c >= d || b - a >= 1440 || d - c >= 1440)
    throw new Error(
      "Check the dates. Each interval must be positive and under 24 hours.",
    );
  return Math.max(0, Math.min(b, d) - Math.max(a, c));
}

// Export a deliberately limited, reviewable projection. Never copy arbitrary
// remarks, credentials, signature text or untrusted extra spreadsheet columns.
export function foreflight(rows: Flight[]) {
  const lines = [
    "ForeFlight Logbook Import",
    "Flights Table",
    FOREFLIGHT_HEADERS.join(","),
  ];
  const time = (n: number) => (n ? hours(n) : "");
  for (const r of rows) {
    const fields: Partial<
      Record<(typeof FOREFLIGHT_HEADERS)[number], string | number>
    > = {
      Date: r.dateIso,
      AircraftID: r.tailNumber ?? "",
      From: r.departureIcao ?? "",
      To: r.destinationIcao ?? "",
      TotalTime: time(r.totalTenths),
      PIC: time(r.picTenths),
      SIC: time(r.sicTenths),
      Solo: time(r.soloTenths),
      Night: time(r.nightTenths),
      CrossCountry: time(r.crossCountryTenths),
      DualReceived: time(r.dualReceivedTenths),
      DualGiven: time(r.dualGivenTenths),
      ActualInstrument: time(r.actualInstrumentTenths),
      SimulatedInstrument: time(r.simulatedInstrumentTenths),
      GroundTraining: time(r.groundTenths),
      SimulatedFlight: time(r.simTenths),
      DayTakeoffs: r.dayTakeoffs || "",
      NightTakeoffs: r.nightTakeoffs || "",
      DayLandingsFullStop: r.dayLandingsFullStop || "",
      NightLandingsFullStop: r.nightLandingsFullStop || "",
    };
    lines.push(
      FOREFLIGHT_HEADERS.map((k) => escapeCsvCell(fields[k])).join(","),
    );
  }
  return lines.join("\r\n");
}
