const express = require('express');

const itemController = require('../controllers/itemController');
const upload = require('../middlewares/upload');
const { pwdCheck } = require('../middlewares/pwdCheck');

const router = express.Router();

router.route('/plainText').post(itemController.createText);
router.route('/plainText/:id').get(pwdCheck, itemController.getText);

router.route('/file').post(upload.single('file'), itemController.createFile);
router.route('/file/:id').get(pwdCheck, itemController.getFile);

module.exports = router;
