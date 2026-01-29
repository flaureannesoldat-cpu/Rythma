const express = require('express');
const router = express.Router();
const { getPool } = require('../../server');

router.get('/', async (req, res) => {

    try {
        const pool = getPool();
        const [rows] = await pool.execute('SELECT post.comment, post.rating, post.createdAt, post.musicTitle, post.musicArtist, post.musicCover, user.name FROM post JOIN user ON post.user_id = user.id ORDER BY post.createdAt DESC;');
        res.json(rows);

    } catch (err) {
        console.error('[ERROR] Erreur dans getposts:', err);
        res.status(500).json({ error: 'Failed to fetch posts'});
    }
});

module.exports = router;