
require('dotenv').config();
require('express-async-errors');

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const rateLimit = require('express-rate-limit');

const app = express();

// Security
app.use(helmet({
  crossOriginResourcePolicy: {
    policy: 'cross-origin'
  }
}));

app.use(cors({
  origin: (process.env.FRONTEND_URL || 'http://localhost:3000')
    .split(',')
    .map(x => x.trim()),
  credentials: true
}));

// Middlewares
app.use(compression());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static uploads
app.use(
  '/uploads',
  express.static(
    path.resolve(__dirname, process.env.UPLOAD_DIR || 'uploads'),
    { maxAge: '7d' }
  )
);

// Login protection
app.use(
  '/api/auth/login',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false
  })
);

// API
const prefix = process.env.API_PREFIX || '/api';

// Health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: 'mysql',
    service: 'promotion-immobiliere-api'
  });
});

// Routes
app.use(prefix + '/auth', require('./src/routes/auth.routes'));

app.use(prefix, require('./src/routes/public.routes'));

app.use(prefix + '/admin', require('./src/routes/admin.routes'));

// 404
app.use((req, res) => {
  res.status(404).json({
    message: 'Route introuvable.'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      message: 'Fichier trop volumineux.'
    });
  }

  if (err.code === 'LIMIT_FILE_COUNT') {
    return res.status(400).json({
      message: 'Maximum 20 fichiers par envoi.'
    });
  }

  res.status(err.status || 500).json({
    message: err.message || 'Erreur serveur.'
  });
});

module.exports = app;
