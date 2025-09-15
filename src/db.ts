import pg from 'pg';

export const db = new pg.Pool({
  user: 'mdruuu',
  host: 'localhost',
  port: 5432,
  database: 'ticker_notes',
  password: process.env.DB_PASSWORD,
});

export async function closeDatabase() {
  await db.end();
}