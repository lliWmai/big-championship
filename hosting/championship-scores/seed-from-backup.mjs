// Turns the saved world-ranking totals into SQL rows for the new D1 database.
// Usage: node seed-from-backup.mjs backup/rankings-actors.json backup/rankings-actresses.json > seed.sql
import {readFileSync} from 'node:fs';
const [actors, actresses] = process.argv.slice(2).map(file => JSON.parse(readFileSync(file, 'utf8')).points);
const row = (id, points) => {
  const kept = Object.fromEntries(Object.entries(points).filter(([, n]) => n > 0));
  return `INSERT INTO championships(id,points) VALUES ('${id}','${JSON.stringify(kept).replaceAll("'", "''")}') ON CONFLICT(id) DO NOTHING;`;
};
console.log(row('legacy-chatgpt-2026-12-15', actors));
console.log(row('actress:legacy-chatgpt-2026-12-15', actresses));
