var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var errorMiddleware = require('./middlewares/error.middleware');
var jsonRouter = require('./routes/json');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/json', jsonRouter);


app.use((req, res, next) => {
  const err = createError(404, "Page not found");
  next(err);
});


app.use(errorMiddleware);

module.exports = app;