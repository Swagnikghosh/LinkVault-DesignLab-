const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');

const AppError = require('../utils/appError');
const Item = require('../models/itemModel');
const { constants } = require('../utils/constants');

const checkPassword = async function (dbPwd, pwd) {
  return await bcrypt.compare(pwd, dbPwd);
};

exports.valCheck = asyncHandler(async (req, res, next) => {
  const itemId = req.params.id;
  const isProtected = req.query.isProtected === 'true';

  const doc = await Item.findById(itemId).select('+password');

  // doc does not exist or expired
  if (!doc) {
    return next(
      new AppError('Link is invalid or expired!', constants.NOT_FOUND),
    );
  }

  const type = req.originalUrl.split('/')[4];

  if (
    (type === 'plainText' && doc.isText !== 'true') ||
    (type === 'file' && doc.isText !== 'false')
  ) {
    return next(
      new AppError('Link is invalid or expired!', constants.NOT_FOUND),
    );
  }

  const docIsProtected = Boolean(doc.password);
  if (!docIsProtected) {
    if (doc.viewsLeft !== null) {
      if (doc.viewsLeft <= 0) {
        return next(new AppError('View limit reached', constants.FORBIDDEN));
      }

      await Item.findByIdAndUpdate(doc._id, {
        $inc: { viewsLeft: -1 },
      });
    }
    req.doc = doc;
    return next();
  }

  // doc has password but URL does NOT specify isProtected=true
  if (docIsProtected && !isProtected) {
    return next(
      new AppError('Link is invalid or expired!', constants.NOT_FOUND),
    );
  }

  // URL says protected but no password provided
  const password = req.query.password;
  if (isProtected && !password) {
    return next(
      new AppError('Please provide a password!', constants.UNAUTHORIZED),
    );
  }

  // password mismatch
  if (isProtected && !(await checkPassword(doc.password, password))) {
    return next(new AppError('Incorrect password!', constants.UNAUTHORIZED));
  }

  if (doc.viewsLeft !== null) {
    if (doc.viewsLeft <= 0) {
      return next(new AppError('View limit reached', constants.FORBIDDEN));
    }

    await Item.findByIdAndUpdate(doc._id, {
      $inc: { viewsLeft: -1 },
    });
  }
  req.doc = doc;
  next();
});
