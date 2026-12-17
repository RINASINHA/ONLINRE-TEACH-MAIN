const mysql = require("mysql2/promise");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, ".env") });

const port = Number(process.env.DB_PORT || 3306);

if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_DEFAULT) {
    throw new Error(
        "Missing database configuration: DB_HOST, DB_USER, and DB_DEFAULT are required"
    );
}

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error("DB_PORT must be a valid port number");
}

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_DEFAULT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = db;

