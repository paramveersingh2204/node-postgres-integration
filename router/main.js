const router = require('express').Router();
const contr = require('../controllers/mainc');

router.get('/', contr.getUsernames);

router.get('/new', contr.createUsernameGet);

router.post('/new', contr.createUsernamePost);

module.exports= router;