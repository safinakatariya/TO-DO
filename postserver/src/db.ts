import { Pool } from 'pg';

export const db = new Pool({
  host: 'localhost',
  user: 'postgres',
  password: '120904',
  database: 'tdm',
  port: 5432,
});