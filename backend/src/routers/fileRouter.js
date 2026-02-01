const express = require('express');

const fileController = require('../controllers/fileController');

const router = express.Router();

router
  .route('/plainText')
  .post(fileController.createText)
  .get(fileController.getText);

router
  .route('/file')
  .post(fileController.createFile)
  .get(fileController.getFile);

module.exports = router;
