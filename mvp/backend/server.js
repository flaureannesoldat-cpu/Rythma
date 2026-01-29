const express = require("express");
const cors = require("cors");
const mysql = require('mysql2/promise');
require("dotenv").config();

const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(express.json());

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DATABASE
};


let pool;

async function initDatabase() {
    try {
        pool = mysql.createPool(dbConfig); 
        console.log("[*] Db connected successfully!");
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS user (
                id INT AUTO_INCREMENT PRIMARY KEY,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                name VARCHAR(100) NOT NULL
            );
        `);

        await pool.execute(`
            CREATE TABLE IF NOT EXISTS post (
                id INT AUTO_INCREMENT PRIMARY KEY,
                rating INT NOT NULL,
                comment VARCHAR(255) NOT NULL,
                user_id INT NOT NULL,
                createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                musicTitle VARCHAR(255),
                musicArtist VARCHAR(255),
                musicCover TEXT,
                FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
            );
        `);

    } catch (err) {
        console.log("[!] Database init error :", err);
        process.exit(1);
    }
}

function getPool() {
    return pool;
}


const PORT = 3001;
initDatabase().then(() => {
    app.use('/api', require('./routes'));

    app.listen(PORT, () => {
        console.log(`[*] Server running on http://localhost:${PORT}`);
        console.log('[*] Routes chargées : /api/auth/login', '/api/auth/register', '/api/feed/posts');
    });
});

module.exports.getPool = getPool;