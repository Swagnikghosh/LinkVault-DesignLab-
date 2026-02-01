const asyncHandler = require('express-async-handler');

const { createOne, getOne } = require('../utils/handlerFactory');
const Item = require('../models/itemModel');

exports.createText = createOne(Item);
exports.createFile = asyncHandler(async (req, res, next) => {});

exports.getText = getOne(Item);
exports.getFile = asyncHandler(async (req, res, next) => {});
