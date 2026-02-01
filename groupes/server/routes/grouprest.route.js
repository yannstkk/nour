const express = require('express');
const router = express.Router();

const controller = require('../controllers/grouprest.controller');

router.get('/', controller.allGroups);

router.get('/:groupId', controller.getGroup);

router.post('/', controller.createGroup);

router.put('/:groupId', controller.updateGroup);

router.delete('/:groupId', controller.deleteGroup);

module.exports = router;