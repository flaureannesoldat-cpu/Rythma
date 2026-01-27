const express = require('express');
const router = express.Router();
const { getPool } = require('../../server');

async function addPost( rating, comment) {
    try {
        const pool = getPool();
        const result = await pool.execute(
            'INSERT INTO post (rating, comment ) VALUES (?, ?)',
            [rating, comment]
        );
        return result;
    } catch (err) {
        console.log("[!] Database error: ", err);
        throw err;
    }
}

router.post('/posts', async (req, res) => {
    try {
        console.log('[*] Requête post reçue :', req.body);

        const {rating, comment} = req.body;

        if (!rating || !comment) {
            return res.status(400).json({
                success: false,
                message: 'Mettre une note et un commentaire'
            });
        }

        const result = await addPost(rating, comment);

        return res.json({
            success: true,
            postId: result.insertId,
            message: 'Post enregistré'
        });
    } catch (err) {
        console.error('[!] Post error', err);

    }
});

module.exports = router ;