const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const xss = require('xss-clean');
const path = require('path');
const cors = require('cors');
const hpp = require('hpp');
const asyncHandler = require('express-async-handler');

// dev imports
const errorHandler = require('./middlewares/errorHandler');
const limiter = require('./middlewares/rateLimiter');
const itemRouter = require('./routers/itemRouter');
const AppError = require('./utils/appError');

const app = express();

// development logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(
  cors({
    origin: "${import.meta.env.VITE_FRONT_END_URL}",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// middleware use
app.use(cookieParser()); // to read from cookies
app.use('/api', limiter); // rate limiter
app.use(express.json({ limit: '10kb' })); // body parser
app.use(express.urlencoded({ extended: true, limit: '10kb' })); // URL-encoded parser (for forms)

// routes
app.use('/api/v1/item', itemRouter);

app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(errorHandler);

module.exports = app;
