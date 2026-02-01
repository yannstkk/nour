var exports = require('express');
var router = exports.Router();

const studentsController = require('../controllers/students.controller');
router.get('/', studentsController.home);

module.exports = router;