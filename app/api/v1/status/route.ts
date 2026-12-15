import { pool } from "../../../../lib/database";

export async function GET() {
  const { rows } = await pool.query(`
    select
      split_part(current_setting('server_version'), ' ', 1) as version,
      current_setting('max_connections')::int as max_connections,
      (select count(*)::int from pg_stat_activity
        where datname = current_database()) as open_connections
  `);

  return Response.json({
    updated_at: new Date().toISOString(),
    database: rows[0],
  });
}
