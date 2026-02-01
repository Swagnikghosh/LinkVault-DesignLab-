const asyncHandler = require('express-async-handler');

const supabase = require('../config/supabase');
const { createOne, getOne } = require('../utils/handlerFactory');
const Item = require('../models/itemModel');
const uploadToSupabase = require('../utils/uploadSupabase');
const AppError = require('../utils/appError');
const { constants } = require('../utils/constants');

const getSignedUrl = async (filePath, duration) => {
  const { data, error } = await supabase.storage
    .from('LinkVault')
    .createSignedUrl(filePath, duration); // 10 minutes

  if (error) {
    throw new AppError(
      'Failed to generate download link. Please try again later.',
      500,
    );
  }

  return data.signedUrl;
};

exports.createText = createOne(Item);
exports.createFile = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('No file uploaded', 400));
  }

  const filePath = await uploadToSupabase(req.file);
  const duration = Math.floor(
    (new Date(req.body.expiresAt) - Date.now()) / 1000,
  );
  const url = await getSignedUrl(filePath, duration);

  const doc = await Item.create({
    item: filePath,
    expiresAt: req.body.expiresAt,
    url: url,
  });

  res.status(201).json({
    status: 'success',
    data: {
      data: doc,
    },
  });
});

exports.getText = getOne(Item);
exports.getFile = asyncHandler(async (req, res, next) => {
  const itemId = req.params.id;

  const doc = await Item.findById(itemId);
  if (!doc) {
    throw new AppError('Link is invalid or expired!', constants.FORBIDDEN);
  }

  res.status(200).json({
    status: 'success',
    data: {
      data: {
        url: doc.url,
      },
    },
  });
});
