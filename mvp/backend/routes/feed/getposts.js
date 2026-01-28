const express = require('express');
const router = express.Router();
const { getPool } = require('../../server');

router.get('/', async (req, res) => {

    try {
        const pool = getPool();
        const [rows] = await pool.execute('SELECT * FROM post');
        res.json(rows);

    } catch (err) {
        console.error('[ERROR] Erreur dans getposts:', err);
        res.status(500).json({ error: 'Failed to fetch posts'});
    }
});

module.exports = router;