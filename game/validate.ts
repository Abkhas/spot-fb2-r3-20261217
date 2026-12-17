// The entry's validator: rebuilds all 2,592 plates and prints the audit. It
// exits 0 only when every promised count is met and no plate duplicates another.
import { runAudit } from './src/records/audit.js';

const report = runAudit();
for (const line of report.lines) console.log(line);
console.log(report.ok ? 'AUDIT OK' : 'AUDIT FAIL');
process.exitCode = report.ok ? 0 : 1;
