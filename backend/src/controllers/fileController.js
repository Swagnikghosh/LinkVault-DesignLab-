const asyncHandler = require('express-async-handler');

exports.createText = asyncHandler(async (req, res, next) => {
  res.status(200).json({ status: 'Hello' });
});
exports.createFile = asyncHandler(async (req, res, next) => {});

exports.getText = asyncHandler(async (req, res, next) => {});
exports.getFile = asyncHandler(async (req, res, next) => {});
