import { createRoot } from "react-dom/client";
import { useRef, useState } from "react";
import { FileUp, Plane, Download, Printer, X, ArrowRight } from "lucide-react";
import {
  analyze,
  durationMinutes,
  foreflight,
  hours,
  nightMinutes,
  recent,
  sample,
  total,
} from "./calculations";
import { CATEGORY_CLASS_LABELS, type FlightCategoryClass } from "./parser";

const mode = location.hash.slice(1);
const root = document.getElementById("root")!;
const notify = (event: string) => parent.postMessage({ event }, "*");
const download = (name: string, text: string) => {
  const url = URL.createObjectURL(
    new Blob([text], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  notify("download");
};
const timeColumns = [
  ["totalTenths", "Flight"],
  ["picTenths", "PIC"],
  ["soloTenths", "Solo"],
  ["dualReceivedTenths", "Dual received"],
  ["sicTenths", "SIC"],
  ["dualGivenTenths", "Dual given"],
  ["nightTenths", "Night"],
  ["crossCountryTenths", "XC"],
  ["actualInstrumentTenths", "Actual IMC"],
  ["simulatedInstrumentTenths", "Hood"],
] as const;
type Report = ReturnType<typeof analyze>;
function ReportView({ report, example }: { report: Report; example: boolean }) {
  const { rows, flights, byClass, byTail, errors, check, matches } = report;
  const [showAll, setShowAll] = useState(false);
  const [date, setDate] = useState(
    example ? "2025-05-20" : new Date().toISOString().slice(0, 10),
  );
  const [goal, setGoal] = useState("100");
  const [metric, setMetric] =
    useState<(typeof timeColumns)[number][0]>("totalTenths");
  const target = /^\d{1,5}(\.\d)?$/.test(goal)
    ? Math.round(Number(goal) * 10)
    : 0;
  const logged = total(flights, metric);
  const problem = errors.length || check.length || matches.length;
  return (
    <>
      <div className="row">
        <strong>
          {rows.length} {rows.length === 1 ? "entry" : "entries"} read
        </strong>
        <small>
          {flights.length} aircraft flights · {hours(total(rows, "simTenths"))}{" "}
          sim · {hours(total(rows, "groundTenths"))} ground
        </small>
      </div>
      {rows.some((r) => r.unverifiedLandings) && (
        <div className="warning">
          General landing counts are omitted. For this preview and conversion,
          use DayLandingsFullStop and NightLandingsFullStop only for verified
          full stops. Check your column names before saving to your account.
        </div>
      )}
      {problem > 0 && (
        <div className="warning">
          {errors.length > 0 && (
            <details open>
              <summary>
                {errors.length} skipped. Totals below are partial.
              </summary>
              <ul>
                {errors.slice(0, 15).map((e) => (
                  <li key={e.rowNumber}>
                    Row {e.rowNumber} · {e.message}
                  </li>
                ))}
              </ul>
              {errors.length > 15 && "Showing the first 15 errors."}
            </details>
          )}
          {matches.length > 0 && (
            <details open>
              <summary>
                {matches.length} possible duplicate groups. All rows counted.
              </summary>
              <p>
                Check same-day flights before relying on totals. Nothing was
                merged.
              </p>
              {matches.slice(0, 20).map(([k, list]) => (
                <div key={k}>
                  {list[0].dateIso} ·{" "}
                  {list[0].tailNumber || "Same route and time"} · rows{" "}
                  {list.map((r) => r.rowNumber).join(", ")}
                </div>
              ))}
              {matches.length > 20 && "Showing the first 20 groups."}
            </details>
          )}
          {check.length > 0 && (
            <details>
              <summary>
                Review {check.length} incomplete or inconsistent entries
              </summary>
              Check missing aircraft, class or hours, and subtotals above flight
              time. Rows {check.map((r) => r.rowNumber).join(", ")}.
            </details>
          )}
        </div>
      )}
      <div className="metrics">
        {timeColumns.slice(0, 4).map(([key, label]) => (
          <div key={key}>
            <small>{label} hours</small>
            <b>{hours(total(flights, key))}</b>
          </div>
        ))}
      </div>
      <p>
        Each flight counts once. Roles can overlap. Missing category fields
        display as zero. Use explicit totals for every flight.
      </p>
      {mode === "progress" && (
        <section>
          <h2>Plan your next milestone</h2>
          <div className="inputs">
            <label>
              Category
              <select
                value={metric}
                onChange={(e) => setMetric(e.target.value as typeof metric)}
              >
                {timeColumns.map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Target hours
              <input
                value={goal}
                inputMode="decimal"
                onChange={(e) => setGoal(e.target.value)}
              />
            </label>
          </div>
          {target > 0 ? (
            <>
              <progress value={Math.min(target, logged)} max={target} />
              <strong>
                {hours(logged)} of {hours(target)} hours ·{" "}
                {hours(Math.max(0, target - logged))} remaining
              </strong>
            </>
          ) : (
            <p>Enter a positive target to one decimal place.</p>
          )}
          <p>
            Use a personal goal. Certificate eligibility also depends on the
            kinds of training and experience you have.
          </p>
        </section>
      )}
      {mode === "converter" && (
        <section>
          <h2>Preview the transfer</h2>
          <p>
            Includes dates, aircraft identifiers, endpoints, recognized time
            fields, takeoffs and full-stop landings. Omits the aircraft table,
            routes, remarks, signatures, approaches, holds, other landings and
            custom fields. Keep your original.
          </p>
          {errors.length > 0 || flights.some((r) => !r.tailNumber) ? (
            <p role="alert">
              Correct skipped rows and missing aircraft IDs before converting.
            </p>
          ) : (
            <button
              onClick={() =>
                download("foreflight-flights.csv", foreflight(rows))
              }
            >
              <Download size={17} />
              Download ForeFlight CSV
            </button>
          )}
          <p>
            Check aircraft and counts against the original. Importing again can
            duplicate flights.
          </p>
        </section>
      )}
      {(mode === "currency" || mode === "analyzer") && (
        <section>
          <h2>Recent takeoffs and full stops</h2>
          <label>
            As of date (UTC)
            <input
              type="date"
              value={date}
              max={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          {!date || date > new Date().toISOString().slice(0, 10) ? (
            <p>Choose today or an earlier day.</p>
          ) : (
            <>
              {byClass.every(([k]) => k === "OTHER") ? (
                <p>
                  Include a Class column such as ASEL or AMEL for estimates.
                </p>
              ) : (
                <div className="scroll">
                  <table className="counts">
                    <thead>
                      <tr>
                        <th>Class</th>
                        <th>All hours</th>
                        <th>Night only</th>
                      </tr>
                    </thead>
                    <tbody>
                      {byClass
                        .filter(([k]) => k !== "OTHER")
                        .map(([k, list]) => (
                          <tr key={k}>
                            <th>{k}</th>
                            {[false, true].map((night) => {
                              const c = recent(list, date, night);
                              return (
                                <td key={String(night)}>
                                  {c.takeoffs}{" "}
                                  {c.takeoffs === 1 ? "takeoff" : "takeoffs"} ·{" "}
                                  {c.landings}{" "}
                                  {c.landings === 1
                                    ? "full stop"
                                    : "full stops"}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p>
                Compare with three of each. All hours includes night. Counts use
                the selected date and 89 prior dates. Check the boundary day,
                type, control duties and night window yourself. Missing counts
                show zero. No legal currency determination.
              </p>
            </>
          )}
        </section>
      )}
      {byClass.length > 0 && (
        <section>
          <h2>Flight hours by class</h2>
          <p className="mobile-hint">Scroll across for all categories.</p>
          <div className="scroll" tabIndex={0} aria-label="Hours by class">
            <table>
              <thead>
                <tr>
                  <th>Class</th>
                  {timeColumns.map(([k, label]) => (
                    <th key={k}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {byClass.map(([k, list]) => (
                  <tr key={k}>
                    <th>{k}</th>
                    {timeColumns.map(([key]) => (
                      <td key={key}>{hours(total(list, key))}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            {byClass
              .map(([k]) =>
                k === "OTHER"
                  ? "OTHER = verify class"
                  : k + " = " + CATEGORY_CLASS_LABELS[k as FlightCategoryClass],
              )
              .join(" · ")}
          </p>
        </section>
      )}
      {byTail.length > 0 && (
        <section>
          <h2>Aircraft history</h2>
          {byTail.map(([tail, list], index) => {
            const dates = list.map((r) => r.dateIso).sort();
            return (
              <div
                className={
                  index >= 8 && !showAll ? "aircraft print-only" : "aircraft"
                }
                key={tail}
              >
                <b>{tail}</b>
                <span>
                  {dates[0]}
                  {dates[0] !== dates.at(-1) ? " to " + dates.at(-1) : ""}
                </span>
                <strong>{hours(total(list))} h</strong>
              </div>
            );
          })}
          {byTail.length > 8 && (
            <button className="ghost" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show less" : "Show all aircraft"}
            </button>
          )}
        </section>
      )}
      <button className="secondary" onClick={() => window.print()}>
        <Printer size={17} />
        Print summary
      </button>
    </>
  );
}

function Logbook() {
  const input = useRef<HTMLInputElement>(null);
  const version = useRef(0);
  const [report, setReport] = useState<Report>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [example, setExample] = useState(false);
  function clear() {
    ++version.current;
    setReport(undefined);
    setBusy(false);
    setError("");
    setExample(false);
    if (input.current) input.current.value = "";
  }
  async function read(file?: File) {
    clear();
    const request = version.current;
    setBusy(true);
    try {
      if (file && file.size > 5_000_000)
        throw new Error("Choose a file up to 5 MB.");
      const csv = file ? await file.text() : sample;
      if (request !== version.current) return;
      const result = analyze(csv);
      setExample(!file);
      setReport(result);
      notify(file ? "analyzed" : "sample");
    } catch (e) {
      if (request === version.current)
        setError(
          e instanceof Error ? e.message : "Check the file and try again.",
        );
    } finally {
      if (request === version.current) setBusy(false);
    }
  }
  return (
    <>
      {!report && (
        <div
          className="drop"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files.length !== 1) {
              clear();
              setError("Choose one logbook file at a time.");
              return;
            }
            const f = e.dataTransfer.files[0];
            if (f) void read(f);
          }}
        >
          <FileUp size={30} color="#1967d2" />
          <h2>Drop your logbook here</h2>
          <p>CSV or TSV · Up to 5 MB and 5,000 rows</p>
          <input
            hidden
            type="file"
            ref={input}
            accept=".csv,.tsv,.txt"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void read(file);
            }}
          />
          <div className="actions">
            <button onClick={() => input.current?.click()}>
              Choose a file
            </button>
            <button className="secondary" onClick={() => void read()}>
              Try sample flights
            </button>
          </div>
          <button
            className="ghost"
            onClick={() =>
              download("logbook-template.csv", sample.split("\n")[0] + "\r\n")
            }
          >
            Download a blank CSV
          </button>
        </div>
      )}
      {busy && <p role="status">Reading on this device…</p>}
      {error && <p role="alert">{error}</p>}
      {report && (
        <>
          <div className="row">
            <strong className="accent">
              <Plane size={17} />
              {example ? "Sample flights" : "Your local preview"}
            </strong>
            <button className="ghost" onClick={clear}>
              <X size={15} />
              Clear and start over
            </button>
          </div>
          <ReportView report={report} example={example} />
        </>
      )}
    </>
  );
}

function Clock() {
  const night = mode === "night";
  const [values, setValues] = useState(["", "", "", ""]);
  const [minutes, setMinutes] = useState<number>();
  const [error, setError] = useState("");
  function change(i: number, value: string) {
    setMinutes(undefined);
    setError("");
    setValues((prev) => prev.map((v, j) => (i === j ? value : v)));
  }
  function calculate() {
    try {
      if (!values[0].trim()) throw new Error("Enter a time first.");
      if (!night && !values[0].match(/\d/))
        throw new Error("Enter a flight duration.");
      const [a, b, c, d] = values;
      setMinutes(night ? nightMinutes(a, b, c, d) : durationMinutes(a));
      notify("calculated");
    } catch (e) {
      setError((e as Error).message);
    }
  }
  return (
    <>
      {night ? (
        <div className="inputs">
          {[
            "Flight start",
            "Flight end",
            "Evening civil twilight ends",
            "Morning civil twilight begins",
          ].map((title, i) => (
            <label key={title}>
              {title} (UTC)
              <input
                type="datetime-local"
                value={values[i]}
                onChange={(e) => change(i, e.target.value)}
              />
            </label>
          ))}
        </div>
      ) : (
        <label>
          Flight durations
          <textarea
            rows={4}
            placeholder={"1:30\n0:45\n2.2"}
            value={values[0]}
            onChange={(e) => change(0, e.target.value)}
            maxLength={30000}
          />
        </label>
      )}
      <div className="actions">
        <button onClick={calculate}>
          {night ? "Calculate night time" : "Add flight times"}
          <ArrowRight size={16} />
        </button>
        <button
          className="secondary"
          onClick={() => {
            setValues(["", "", "", ""]);
            setMinutes(undefined);
            setError("");
          }}
        >
          Clear
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {minutes !== undefined && (
        <div role="status" className="metrics">
          <div>
            <small>Hours and minutes</small>
            <b>
              {Math.floor(minutes / 60)}:{String(minutes % 60).padStart(2, "0")}
            </b>
          </div>
          <div>
            <small>Decimal hours</small>
            <b>{(minutes / 60).toFixed(2)}</b>
          </div>
        </div>
      )}
    </>
  );
}

function Paper() {
  return (
    <>
      <div className="actions">
        <button
          onClick={() => {
            notify("print");
            window.print();
          }}
        >
          <Printer size={17} />
          Print or save PDF
        </button>
        <button
          className="secondary"
          onClick={() =>
            download("pilot-logbook.csv", sample.split("\n")[0] + "\r\n")
          }
        >
          <Download size={16} />
          Blank CSV
        </button>
      </div>
      <h2>Pilot flight log</h2>
      <p>Name ____________________________</p>
      <div className="scroll">
        <table className="paper">
          <thead>
            <tr>
              {[
                "Date",
                "Aircraft",
                "Class",
                "From",
                "To",
                "Total",
                "PIC",
                "Solo",
                "Dual",
                "Night",
                "Remarks",
              ].map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 14 }, (_, i) => (
              <tr key={i}>
                {Array.from({ length: 11 }, (_, j) => (
                  <td key={j} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

createRoot(root).render(
  mode === "paper" ? (
    <Paper />
  ) : mode === "night" || mode === "time" ? (
    <Clock />
  ) : (
    <Logbook />
  ),
);
new ResizeObserver(() =>
  parent.postMessage({ height: root.offsetHeight }, "*"),
).observe(root);
