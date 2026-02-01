var express = require('express');
var router = express.Router();

const groupsController = require('../controllers/groups.controller');

router.get('/', groupsController.home);

module.exports = router;
