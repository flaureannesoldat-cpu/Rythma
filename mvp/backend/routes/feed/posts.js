const express = require('express');
const router = express.Router();
const { getPool } = require('../../server');

async function addPost( rating, comment, userId, musicTitle, musicArtist, musicCover) {
    try {
        const pool = getPool();
        const result = await pool.execute(
            'INSERT INTO post (rating, comment, user_id, musicTitle, musicArtist, musicCover ) VALUES (?, ?, ?, ?, ?, ?)',
            [rating, comment, userId, musicTitle, musicArtist, musicCover]
        );
        return result;
    } catch (err) {
        console.log("[!] Database error: ", err);
        throw err;
    }
}

router.post('/', async (req, res) => {
    try {
        console.log('[*] Requête post reçue :', req.body);

        const {rating, comment, userId, musicTitle, musicArtist, musicCover} = req.body;
        //const userId = req.user.id;

        if (!rating || !comment) {
            return res.status(400).json({
                success: false,
                message: 'Mettre une note et un commentaire'
            });
        }

        const result = await addPost(rating, comment, userId, musicTitle, musicArtist, musicCover);

        return res.json({
            success: true,
            postId: result.insertId,
            message: 'Post enregistré'
        });
    } catch (err) {
        console.error('[!] Post error', err);
        return res.status(500).json({
            success: false,
            error: 'Erreur de post'});

    }
});

module.exports = router;