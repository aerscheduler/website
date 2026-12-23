import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
const js = await build({
  entryPoints: ["src/pilot-tools/calculations.ts"],
  bundle: true,
  write: false,
  format: "esm",
});
const {
  analyze,
  sample,
  total,
  recent,
  durationMinutes,
  nightMinutes,
  foreflight,
} = await import(
  "data:text/javascript;base64," +
    Buffer.from(js.outputFiles[0].contents).toString("base64")
);
test("overlapping solo and PIC never add to total", () => {
  const r = analyze(sample);
  assert.deepEqual(
    ["totalTenths", "picTenths", "soloTenths", "dualReceivedTenths"].map((k) =>
      total(r.flights, k),
    ),
    [42, 26, 14, 16],
  );
  assert.equal(r.matches.length, 0);
  assert.equal(r.byTail.length, 2);
});
test("same-day aircraft groups preserve both flights and identify row numbers", () => {
  const r = analyze(sample + "\n" + sample.split("\n")[1]);
  assert.deepEqual(
    r.matches[0][1].map((f) => f.rowNumber),
    [2, 5],
  );
  assert.equal(total(r.flights), 56);
});
test("device and ground hours stay outside aircraft hours", () => {
  const r = analyze(
    "Date,Aircraft,Class,Total,Ground,Dual Received\n2025-04-12,SIM,ATD,2,,2\n2025-04-12,,,0,1,1",
  );
  assert.equal(r.flights.length, 0);
  assert.equal(total(r.rows, "simTenths"), 20);
  assert.equal(total(r.rows, "groundTenths"), 10);
});
test("currency keeps class boundaries and separates night, no future or ambiguous boundary", () => {
  const { byClass } = analyze(sample);
  assert.deepEqual(recent(byClass[0][1], "2025-05-20", false), {
    takeoffs: 2,
    landings: 2,
  });
  assert.deepEqual(recent(byClass[0][1], "2025-05-20", true), {
    takeoffs: 1,
    landings: 1,
  });
  assert.equal(recent(byClass[1][1], "2025-05-19", false).takeoffs, 0);
  assert.equal(recent(byClass[0][1], "2025-08-12", false).takeoffs, 1);
});
test("bad counts, overflowing dates, unsupported times and huge files", () => {
  for (const row of [
    "2025-02-31,N123,1,2",
    "2025-03-03,N123,1:60,2",
    "2025-03-03,N123,1,3oops",
    "2025-03-03,N123,1,3e1",
  ])
    assert.throws(() => analyze("Date,Aircraft,Total,DayTakeoffs\n" + row));
  assert.throws(() => analyze("Date,Total,Total\n2025-01-01,1,2"));
  assert.throws(() => analyze(sample + '\n"bad'));
  assert.throws(() => analyze("Date,Total\n" + "2025-01-01,1\n".repeat(5001)));
  assert.equal(
    analyze("Date,Total\n" + "2025-01-01,1\n".repeat(5000)).rows.length,
    5000,
  );
});
test("partial imports give exact exclusions, with no credit for invalid rows", () => {
  const r = analyze(sample + "\n2025-02-31,N123,ASEL,,,50");
  assert.deepEqual(
    r.errors.map((e) => e.rowNumber),
    [5],
  );
  assert.equal(total(r.flights), 42);
});
test("roundtrip common fields and never copy private notes or formula triggers", () => {
  const result = analyze(
    'Date,Aircraft,Total,PIC,Remarks\n2025-01-01,=malicious,1:30,1.5,"private, notes"',
  );
  const out = foreflight(result.rows);
  assert.match(out, /'=malicious/);
  assert.doesNotMatch(out, /private/);
  assert.equal(total(analyze(out).flights), 15);
  assert.equal(total(analyze(foreflight(analyze(sample).rows)).flights), 42);
});
test("ForeFlight aircraft table, MyFlightbook, LogTen TSV, Garmin", () => {
  for (const file of [
    "Aircraft Table\nAircraftID,Class\nN1,AMEL\nFlights Table\nDate,AircraftID,TotalTime\n2025-12-10,N1,1.5",
    "Date,Tail Number,Total Flight Time\n2025-12-10,N1,1.5",
    "flight_flightdate\taircraft_aircraftid\tflight_totaltime\n2025-12-10\tN1\t1:30",
    "Date,Aircraft Type,Aircraft,Total Time\n2025-12-10,C172,N1,1.5",
  ]) {
    const r = analyze(file);
    assert.equal(total(r.flights), 15);
    if (file.startsWith("Aircraft Table"))
      assert.equal(r.flights[0].categoryClass, "AMEL");
  }
});
test("durations exceed one day and preserve minutes before rounding", () => {
  assert.equal(durationMinutes("1:30\n0:45\n2.2"), 267);
  assert.equal(durationMinutes("23:59, 0:01, 1.5"), 1530);
  for (const v of ["2:60", "1e2", "-3", "1:2"])
    assert.throws(() => durationMinutes(v));
});
test("UTC night intersection across midnight", () => {
  const d = "2026-03-09T",
    p = "2026-03-08T";
  assert.equal(
    nightMinutes(p + "23:30", d + "01:00", d + "00:15", d + "10:00"),
    45,
  );
  assert.equal(
    nightMinutes(p + "22:00", p + "23:00", d + "00:15", d + "10:00"),
    0,
  );
  assert.throws(() =>
    nightMinutes(p + "22:00", p + "21:00", d + "00:15", d + "10:00"),
  );
});
test("general landing counts never become full stops or currency credits", () => {
  const { flights } = analyze(
    "Date,Aircraft,Class,Total,Night Takeoffs,Night Landings,flight_daylandings\n2025-05-20,N1,ASEL,1,3,3,3",
  );
  assert.equal(flights[0].unverifiedLandings, true);
  assert.equal(recent(flights, "2025-05-20", true).landings, 0);
  const [f] = analyze(foreflight(flights)).flights;
  assert.equal(f.nightLandingsFullStop + f.dayLandingsFullStop, 0);
});
test("ambiguous or missing hours and impossible subtotals block conversion", () => {
  for (const columns of [
    "Flight Time,PIC\n2025-05-20,N1,ASEL,3,1",
    "Total,PIC\n2025-05-20,N1,ASEL,,1",
    "Total,SimulatedInstrument\n2025-05-20,N1,ASEL,1,11",
    "Total,TotalTime\n2025-05-20,N1,ASEL,1,2",
    "Total,PIC\n2025-05-20,N1,ASEL,0,0",
  ])
    assert.throws(() => analyze("Date,Aircraft,Class," + columns));
  assert.equal(durationMinutes("0.02\n0.205"), 14);
});
test("equipment markers override class and helicopter time stays out of AMEL", () => {
  const a = analyze(
    "Date,Aircraft,Class,Aircraft Type,Total,DayTakeoffs,DayLandingsFullStop\n2025-05-20,TRNR1,ASEL,Full Flight Simulator,2,3,3\n2025-05-20,N1,Multi Engine Helicopter,AW139,1,3,3",
  );
  assert.equal(total(a.flights), 10);
  assert.equal(total(a.rows, "simTenths"), 20);
  assert.deepEqual(
    a.byClass.map(([key]) => key),
    ["RH"],
  );
});
test("ambiguous mixed time and truncated identifiers cannot be transferred", () => {
  for (const row of [
    "N1,ASEL,2,2,0,0,KAPA",
    "N1,ATD,2,1,0,0,KAPA",
    "N1,ASEL,1,0,2,3,KAPA",
    "N1,ASEL,1,0,0,1,Watsonville Municipal (KWVI)",
    "N".repeat(40) + ",ASEL,1,0,0,1,KAPA",
  ])
    assert.throws(() =>
      analyze(
        "Date,Aircraft,Class,Total,SimulatedFlight,Ground,Dual Received,From\n2025-01-01," +
          row,
      ),
    );
});
test("separate equipment and non-airplane category outrank engine count", () => {
  const r = analyze(
    "Date,Aircraft,Category,Class,Equipment,Total,DayTakeoffs,DayLandingsFullStop\n2025-05-20,N1,Helicopter,Multi Engine,,2,3,3\n2025-05-20,TRNR1,Airplane,ASEL,Full Flight Simulator,2,3,3\n2025-05-20,N3,Rotorcraft,Multi Engine,,2,3,3",
  );
  assert.deepEqual(
    r.byClass.map(([key]) => key),
    ["RH", "OTHER"],
  );
  assert.equal(total(r.rows, "simTenths"), 20);
  assert.equal(total(r.flights), 40);
});
