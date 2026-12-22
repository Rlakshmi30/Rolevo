import fs from 'fs';
import path from 'path';
import pool from './db';
async function migrate(): Promise<void>{
    const schemaPath = path.join(__dirname, '..', 'db', 'schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf8');
    await pool.query(sql);
    console.log('Table Created');
}
migrate()
.catch ((err: unknown) => {
    console.error('Migration failed:', err);
    process.exitCode = 1;
})
.finally(() => pool.end());