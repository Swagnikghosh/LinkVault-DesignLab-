const express = require('express');

const itemController = require('../controllers/itemController');

const router = express.Router();

router.route('/plainText').post(itemController.createText);
router.route('/plainText/:id').get(itemController.getText);

router.route('/file').post(itemController.createFile);
router.route('/file/:id').get(itemController.getFile);

module.exports = router;
