const express = require('express');
const userRoutes = require('./routes/users');

const app = express();

// JSON body parsing
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// Routes
app.use('/api/users', userRoutes);

module.exports = app;
