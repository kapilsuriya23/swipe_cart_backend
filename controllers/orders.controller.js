const Order   = require('../models/Order');
const Cart    = require('../models/Cart');
const Product = require('../models/Product');

// ── GET /api/orders ───────────────────────────────────────────────────────────

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/orders/:id ───────────────────────────────────────────────────────

const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id:  req.params.id,
      user: req.user._id,
    });
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/orders ──────────────────────────────────────────────────────────
// Body: { addressId, paymentMethod }
// Reads items directly from the user's cart in the DB.

const placeOrder = async (req, res, next) => {
  try {
    const { address, paymentMethod = 'COD' } = req.body;

    if (!address) {
      return res.status(400).json({ message: 'Delivery address is required.' });
    }

    // Get cart
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty.' });
    }

    // Build order items with snapshot of product data
    const items = cart.items.map((item) => ({
      product:  item.product._id,
      name:     item.product.name,
      price:    item.product.price,
      imageUrl: item.product.imageUrl,
      quantity: item.quantity,
    }));

    // Calculate total (price × qty + shipping)
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shipping = subtotal > 999 ? 0 : 99;
    const total    = subtotal + shipping;

    const order = await Order.create({
      user:          req.user._id,
      items,
      total,
      address,
      paymentMethod,
      status:        'Processing',
    });

    // Clear cart after placing order
    cart.items = [];
    await cart.save();

    res.status(201).json({ order });
  } catch (err) {
    next(err);
  }
};

module.exports = { getOrders, getOrder, placeOrder };