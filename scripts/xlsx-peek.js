// node xlsx-peek.js <dir> [sector-regex] : prints sheet names, header rows and row counts,
// and (with a regex) counts rows whose text matches it. Minimal XLSX reader via `unzip -p`.
const {execFileSync} = require("child_process");
const fs = require("fs"), path = require("path");
const dir = process.argv[2], re = process.argv[3] ? new RegExp(process.argv[3], "i") : null;
const un = (f, p) => { try { return execFileSync("unzip", ["-p", f, p], {maxBuffer: 1 << 28}).toString("utf8"); } catch (_) { return ""; } };
const dec = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function read(f) {
  const ss = [...un(f, "xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m => dec([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join("")));
  const wbx = un(f, "xl/workbook.xml");
  const names = [...wbx.matchAll(/<sheet [^>]*name="([^"]*)"/g)].map(m => dec(m[1]));
  return names.map((name, i) => {
    const x = un(f, `xl/worksheets/sheet${i + 1}.xml`);
    const rows = [...x.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map(r => [...r[1].matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)].map(c => {
      const t = /t="(\w+)"/.exec(c[1]); const v = /<v>([\s\S]*?)<\/v>/.exec(c[2] || ""); const is = /<t[^>]*>([\s\S]*?)<\/t>/.exec(c[2] || "");
      if (t && t[1] === "s" && v) return ss[+v[1]]; if (is) return dec(is[1]); return v ? v[1] : "";
    }));
    return {name, rows};
  });
}
module.exports = read;
if (require.main === module) for (const f of fs.readdirSync(dir).filter(x => x.endsWith(".xlsx")).sort()) {
  for (const s of read(path.join(dir, f))) {
    const nonEmpty = s.rows.filter(r => r.some(Boolean));
    console.log(`== ${f} | ${s.name} | ${nonEmpty.length} rows`);
    nonEmpty.slice(0, 2).forEach(r => console.log("   ", JSON.stringify(r.filter(Boolean).slice(0, 16))));
    if (re) console.log("    matching:", nonEmpty.filter(r => re.test(r.join(" "))).length);
  }
}
