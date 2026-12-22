import 'dotenv/config';
import { Pool } from 'pg';
const connectionString= process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error('DATABASE_URL is missing. Check server/.env');
}
console.log('Connecting to:', connectionString.replace(/:[^:@/]+@/, ':****@'))
const pool = new Pool({ connectionString });

export default pool;