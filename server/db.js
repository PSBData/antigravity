const Database = require('better-sqlite3');
const path = require('path');

// Initialize database file
const dbPath = path.join(__dirname, 'database.db');
const db = new Database(dbPath, { verbose: console.log });

// Create Scripts table if it does not exist
// We stringify the JSON payload of 'scriptData' and 'paramsData'
db.exec(`
  CREATE TABLE IF NOT EXISTS scripts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    scriptData TEXT NOT NULL,
    paramsData TEXT NOT NULL,
    createdAt TEXT
  )
`);

console.log("Database initialized at", dbPath);

module.exports = db;
