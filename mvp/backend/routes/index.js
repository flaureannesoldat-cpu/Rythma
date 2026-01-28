const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth/login'));
router.use('/auth', require('./auth/register'));

router.use('/getposts', require('./feed/getposts'));
router.use('/feed/posts', require('./feed/posts'));

module.exports = router;