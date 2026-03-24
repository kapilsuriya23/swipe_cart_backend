const express      = require('express');
const cors         = require('cors');
const dotenv       = require('dotenv');
const { connectDB } = require('./config/db');
const errorHandler  = require('./middleware/errorHandler');

dotenv.config();

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Request logger (shows every API call in terminal) ─────────────────────────
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('  Body:', JSON.stringify(req.body));
  }
  const originalJson = res.json.bind(res);
  res.json = (data) => {
    if (res.statusCode >= 400) {
      console.log(`  ERROR ${res.statusCode}:`, JSON.stringify(data));
    }
    return originalJson(data);
  };
  next();
});

// ── Routes ────────────────────────────────────────────────────────────────────
const { cartRouter, wishlistRouter, ordersRouter, addressRouter } =
  require('./routes/index');

app.use('/api/auth',      require('./routes/auth.routes'));
app.use('/api/products',  require('./routes/products.routes'));
app.use('/api/cart',      cartRouter);
app.use('/api/wishlist',  wishlistRouter);
app.use('/api/orders',    ordersRouter);
app.use('/api/addresses', addressRouter);

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'Swipe Cart API is running 🛍️', time: new Date() });
});

// ── Error handler ─────────────────────────────────────────────────────────────
app.use(errorHandler);

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\nServer running on port ${PORT} — ${process.env.NODE_ENV} mode`);
    console.log(`Test: http://localhost:${PORT}/api/products\n`);
  });
});