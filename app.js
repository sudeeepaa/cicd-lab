const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from CI/CD pipeline - Sudeepa Santhanam (2547252)');
});

module.exports = app;
