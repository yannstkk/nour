var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index.router'); // Pour la page d'accueil
var studentsRouter = require('./routes/students.router'); // Pour les pages HTML 
var studentrestRouter = require('./routes/studentrest.route'); // Pour l'API REST
var groupsRouter = require('./routes/groups.router'); // Pour les pages HTML
var grouprestRouter = require('./routes/grouprest.route'); // Pour l'API REST

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


app.use('/', indexRouter);
app.use('/students', studentsRouter);
app.use('/studentrest', studentrestRouter);
app.use('/groups', groupsRouter);
app.use('/grouprest', grouprestRouter);

app.use(function(req, res, next) {
    next(createError(404));
  });
  
  // error handler
app.use(function(err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};
  
    // render the error page
    res.status(err.status || 500);
    res.render('error');
});
  
module.exports = app;
  

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur en ligne sur le port ${PORT}`);
});
