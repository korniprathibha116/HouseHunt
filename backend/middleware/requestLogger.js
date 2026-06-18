const expressWinston = require('express-winston');
const logger = require('../utils/logger');

const requestLogger = expressWinston.logger({
  winstonInstance: logger,
  meta: true,
  msg: '{{req.method}} {{req.url}} {{res.statusCode}} - {{res.responseTime}}ms',
  expressFormat: false,
  colorize: false,
  ignoreRoute: function (req, res) { return false; }
});

module.exports = requestLogger;
