/**
 * Exports `Table1` from the Access database into JSON the app can read.
 *
 * Run with: bun run export:results
 *
 * The database can only be opened by the 32-bit Microsoft.ACE.OLEDB provider — Office
 * here is 32-bit Click-to-Run, and the 64-bit registration is orphaned (ProgID present,
 * no InprocServer32, no 64-bit DLL). So this shells out to SysWOW64 PowerShell rather
 * than using any Node driver, and no deployed server ever touches the .accdb: the app
 * reads only the committed JSON this produces.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

const DB_PATH = path.join(projectRoot, "data", "Result Statistics.accdb");
const OUT_PATH = path.join(projectRoot, "src", "lib", "result", "results.json");
const PS32 =
  "C:\\Windows\\SysWOW64\\WindowsPowerShell\\v1.0\\powershell.exe";

/** Columns copied verbatim from Table1 — note `Percian` and the trailing `1`. */
const COLUMNS = [
  "ID",
  "RollNoReal",
  "FormNo",
  "Name",
  "FatherName",
  "DOB",
  "TabName",
  "RefNo",
  "Bundle",
  "PrevRollNo",
  "PrevSessYear",
  "Session",
  "RegNum",
  "English",
  "Urdu",
  "Islamiyat",
  "Pakistan Studies",
  "Advance Islamic Studies",
  "Physics",
  "Chemistry",
  "Math",
  "Biology",
  "Advance Islamic Studies1",
  "Home Economics",
  "Percian",
  "Punjabi",
];

const TMP_JSON = path.join(projectRoot, "data", ".table1.raw.json");

// PowerShell writes the file itself: piping JSON back over stdout invites CLIXML
// wrapping and codepage mangling, and these rows contain no secrets worth streaming.
const psScript = `
$ErrorActionPreference = "Stop"
$db = ${JSON.stringify(DB_PATH)}
$out = ${JSON.stringify(TMP_JSON)}
$names = @(${COLUMNS.map((c) => `"${c}"`).join(",")})

$conn = New-Object -ComObject ADODB.Connection
$conn.Open("Provider=Microsoft.ACE.OLEDB.16.0;Data Source=$db;")
$rs = New-Object -ComObject ADODB.Recordset
$rs.Open("SELECT * FROM [Table1] ORDER BY ID", $conn, 3, 1)

$rows = New-Object System.Collections.ArrayList
while (-not $rs.EOF) {
  $row = [ordered]@{}
  foreach ($n in $names) {
    $v = $rs.Fields.Item($n).Value
    if ($v -is [DateTime]) { $v = $v.ToString("yyyy-MM-dd") }
    if ($null -eq $v) { $row[$n] = $null } else { $row[$n] = $v }
  }
  [void]$rows.Add($row)
  $rs.MoveNext()
}
$rs.Close()
$conn.Close()

$rows | ConvertTo-Json -Depth 4 | Set-Content -Path $out -Encoding UTF8
Write-Output ("EXPORTED " + $rows.Count)
`;

const encoded = Buffer.from(psScript, "utf16le").toString("base64");

const result = spawnSync(
  PS32,
  ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded],
  { encoding: "utf8" },
);

if (result.error) {
  console.error(`Could not run 32-bit PowerShell at ${PS32}`);
  throw result.error;
}

const stdout = (result.stdout ?? "").trim();
if (!stdout.includes("EXPORTED")) {
  console.error(result.stderr || stdout || "(no output)");
  throw new Error("Access export failed — see PowerShell output above.");
}

// Windows PowerShell's -Encoding UTF8 always prepends a BOM, which JSON.parse rejects.
const rawText = readFileSync(TMP_JSON, "utf8").replace(/^﻿/, "");
const raw = JSON.parse(rawText);
// ConvertTo-Json emits a bare object, not an array, when there is exactly one row.
const rows = Array.isArray(raw) ? raw : [raw];

rmSync(TMP_JSON, { force: true });

rows.sort((a, b) => Number(a.ID) - Number(b.ID));

mkdirSync(path.dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, `${JSON.stringify(rows, null, 2)}\n`, "utf8");

console.log(
  `Exported ${rows.length} row(s) -> ${path.relative(projectRoot, OUT_PATH)}`,
);
console.log(`Roll numbers: ${rows.map((r) => r.RollNoReal).join(", ")}`);
