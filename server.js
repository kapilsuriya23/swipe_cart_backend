const express      = require('express');
const cors         = require('cors');
const dotenv       = require('dotenv');
const { connectDB } = require('./config/db');
const errorHandler  = require('./middleware/errorHandler');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const { cartRouter, wishlistRouter, ordersRouter, addressRouter } =
  require('./routes/index');

app.use('/api/auth',      require('./routes/auth.routes'));
app.use('/api/products',  require('./routes/products.routes'));
app.use('/api/cart',      cartRouter);
app.use('/api/wishlist',  wishlistRouter);
app.use('/api/orders',    ordersRouter);
app.use('/api/addresses', addressRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Swipe Cart API is running 🛍️' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});