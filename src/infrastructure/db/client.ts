import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./drizzle/schema";

// Ensure the data directory exists or use a local file
// For this app, simply 'sqlite.db' in the root is fine for local dev
const sqlite = new Database("sqlite.db");
export const db = drizzle(sqlite, { schema });
