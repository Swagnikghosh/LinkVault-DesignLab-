const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');

const supabase = require('../config/supabase');
const Item = require('../models/itemModel');
const uploadToSupabase = require('../utils/uploadSupabase');
const AppError = require('../utils/appError');
const { constants } = require('../utils/constants');

const getSignedUrl = async (filePath, duration = 10 * 60) => {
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

exports.createText = asyncHandler(async (req, res, next) => {
  const maxViews = Number(req.body.maxViews);
  if (maxViews) {
    req.body.viewsLeft = maxViews;
  }
  const doc = await Item.create(req.body);

  let url = `${process.env.TEXT_DOWNLOAD_LINK.replace('<PORT>', process.env.PORT)}${doc._id}`;
  if (doc.password) {
    url += '?isProtected=true&password=<PASSWORD>';
  }

  res.status(201).json({
    status: 'success',
    data: {
      url,
    },
  });
});

exports.createFile = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('No file uploaded', 400));
  }

  const uploadPromise = uploadToSupabase(req.file);
  const hashPromise = req.body.password
    ? bcrypt.hash(req.body.password, 10)
    : Promise.resolve(undefined);

  const [filePath, hashedPassword] = await Promise.all([
    uploadPromise,
    hashPromise,
  ]);
  // default 10 min duration
  let duration = 10 * 60;
  // check for valid duration
  if (req.body.expiresAt) {
    const expiresAt = new Date(req.body.expiresAt);

    if (!Number.isNaN(expiresAt.getTime())) {
      const diff = Math.floor((expiresAt - Date.now()) / 1000);

      if (diff > 0) {
        duration = diff;
      }
    }
  }
  const url = await getSignedUrl(filePath, duration);

  let data = {
    item: filePath,
    expiresAt: req.body.expiresAt,
    url: url,
    isText: false,
  };

  // include password field if password protected
  // include password field if password protected
  if (hashedPassword) data.password = hashedPassword;

  const maxViews = Number(req.body.maxViews);
  if (maxViews) {
    data.maxViews = maxViews;
    data.viewsLeft = maxViews;
  }

  const doc = await Item.create(data);

  let localUrl = `${process.env.FILE_DOWNLOAD_LINK.replace('<PORT>', process.env.PORT)}${doc._id}`;
  if (doc.password) {
    localUrl += '?isProtected=true&password=<PASSWORD>';
  }

  res.status(201).json({
    status: 'success',
    data: {
      localUrl,
    },
  });
});

exports.getText = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      text: req.doc.item,
    },
  });
});

exports.getFile = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      downloadUrl: req.doc.url,
    },
  });
});
