// Builds network-data.json for the "LBS Alumni Network" chapter from the Career Centre internship directories.
// Contains classmates' names and emails: the owner chose to keep it inside the private artifact (1 Dec 2026).
// Never copy network-data.json into starter/, site/ or key-sussex-web/public/.
// node build-network.js <directory folder>
const read = require(process.env.XLSX_PEEK || "./xlsx-peek.js");
const fs = require("fs"), path = require("path");
const dir = process.argv[2];
const files = [
  ["MBA2023", "MBA", "2022", "MBA2023 final All Internships for Internship Directory 13.12.2022.xlsx"],
  ["MBA2024", "MBA", "2023", "MBA2024 Internship directory 18.08.2023 (1).xlsx"],
  ["MBA2025", "MBA", "2024", "MBA2025 Internship directory 09.08.2024.xlsx"],
  ["MBA2026", "MBA", "2025", "MBA2026 Internship directory.xlsx"],
  ["MiFFT2022", "MiFFT", "2022", "MiFFT2022 Internship Directory - post verification 12.08.22.xlsx"],
  ["MiFFT2023", "MiFFT", "2023", "MiFFT2023 Internship directory 18.08.2023 (1).xlsx"],
  ["MiFFT2024", "MiFFT", "2024", "MiFFT2024 Internship directory 09.08.2024.xlsx"],
  ["MiFFT2025", "MiFFT", "2025", "MiFFT2025 Internship Directory.xlsx"],
];
const clean = s => String(s ?? "").replace(/\s+/g, " ").trim();
const rows = [];
for (const [cohort, prog, summer, f] of files) {
  const all = read(path.join(dir, f))[0].rows.filter(r => r.some(Boolean));
  const hi = all.findIndex(r => r.some(c => /^(name of )?employer/i.test(clean(c))));
  const h = all[hi].map(c => clean(c).toLowerCase());
  const ix = re => h.findIndex(x => re.test(x));
  const iF = ix(/^first/), iL = ix(/^last/), iE = ix(/email/), iC = ix(/employer/), iK = ix(/country|location/), iI = ix(/industry/);
  for (const r of all.slice(hi + 1)) {
    if (!clean(r[iC])) continue;
    const ind = clean(r[iI]);
    rows.push({n: (clean(r[iF]) + " " + clean(r[iL])).trim(), e: clean(r[iE]).toLowerCase(), co: clean(r[iC]), k: clean(r[iK]),
      s: clean(ind.split(/\s+-\s+/)[0]) || "Other", i: ind, c: cohort, p: prog, y: summer});
  }
}
const out = {source: "LBS Career Centre internship directories (MBA2023–MBA2026, MiFFT2022–MiFFT2025)", checked: "2026-12-01",
  notice: "Shared by the Career Centre for LBS students' own networking. Not to be shared outside LBS without the school's consent.", rows};
fs.writeFileSync(path.join(__dirname, "network-data.json"), JSON.stringify(out));
const sec = {}; rows.forEach(r => sec[r.s] = (sec[r.s] || 0) + 1);
console.log(rows.length, "rows;", JSON.stringify(sec));
