import { auditContent } from "./content-audit";

const report = auditContent();
if (process.argv.includes("--json")) {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const row of report.inventory) {
    const partitions = Object.entries(row.groups)
      .map(([key, n]) => key + " " + n)
      .join(", ");
    console.log(
      row.number.toString().padStart(2, "0") +
        "  " +
        row.name +
        " — " +
        (row.entries ? row.entries + " entries" : "procedural") +
        (partitions ? " (" + partitions + ")" : ""),
    );
  }
  console.log(
    report.games +
      " games; " +
      report.entries +
      " bank entries; " +
      report.proceduralGames +
      " procedural games; " +
      report.issues.length +
      " issues.",
  );
  report.issues.forEach((issue) => console.error(issue));
}
if (report.issues.length) process.exitCode = 1;
