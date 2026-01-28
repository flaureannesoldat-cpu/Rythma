const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth/login'));
router.use('/auth', require('./auth/register'));


router.use('/feed', require('./feed/posts'));

router.use('/music', require('./music/search'));

module.exports = router;