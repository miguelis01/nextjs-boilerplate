import { Pool } from "pg";

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Without a listener, losing an idle connection is an uncaught exception.
pool.on("error", (error) => console.error(error.message));
