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
  const password = req.query.password;
  const queryProtected = req.query.isProtected;
  console.log(queryProtected);
  const doc = await Item.findById(itemId).select('+password');

  // 1️⃣ doc not found / expired by TTL
  if (!doc) {
    return next(
      new AppError('Link is invalid or expired!', constants.NOT_FOUND)
    );
  }

  // 2️⃣ validate route type vs doc type
  const isFileRoute = req.originalUrl.includes('/file/');
  const isTextRoute = req.originalUrl.includes('/plainText/');

  if (
    (isTextRoute && doc.isText !== 'true') ||
    (isFileRoute && doc.isText !== 'false')
  ) {
    return next(
      new AppError('Link is invalid or expired!', constants.NOT_FOUND)
    );
  }

  const isProtected = Boolean(doc.password);


  if (!queryProtected && isProtected) {
    return next(
      new AppError('Link is invalid or expired!', constants.NOT_FOUND)
    );
  }


  // 3️⃣ password required
  if (isProtected && !password) {
    return next(
      new AppError('Password required', constants.UNAUTHORIZED)
    );
  }

  // 4️⃣ password mismatch
  if (isProtected && !(await checkPassword(doc.password, password))) {
    return next(
      new AppError('Incorrect password!', constants.UNAUTHORIZED)
    );
  }

  // 5️⃣ view limit (after auth)
  if (doc.viewsLeft !== null) {
    if (doc.viewsLeft <= 0) {
      return next(
        new AppError('View limit reached', constants.FORBIDDEN)
      );
    }

    await Item.findByIdAndUpdate(doc._id, {
      $inc: { viewsLeft: -1 },
    });
  }

  // 6️⃣ success
  req.doc = doc;
  next();
});

