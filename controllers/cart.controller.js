const Cart = require('../models/Cart');

// Helper to populate cart items
const populatedCart = (userId) =>
  Cart.findOne({ user: userId }).populate('items.product');

// ── GET /api/cart ─────────────────────────────────────────────────────────────

const getCart = async (req, res, next) => {
  try {
    const cart = await populatedCart(req.user._id);
    res.json({ items: cart ? cart.items : [] });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/cart ────────────────────────────────────────────────────────────
// Body: { productId, quantity }

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId is required.' });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    const existingIdx = cart.items.findIndex(
      (i) => i.product.toString() === productId
    );

    if (existingIdx !== -1) {
      cart.items[existingIdx].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();
    const populated = await populatedCart(req.user._id);
    res.json({ items: populated.items });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/cart/:productId ──────────────────────────────────────────────────
// Body: { quantity }

const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1.' });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found.' });

    const item = cart.items.find(
      (i) => i.product.toString() === req.params.productId
    );
    if (!item) return res.status(404).json({ message: 'Item not in cart.' });

    item.quantity = quantity;
    await cart.save();
    const populated = await populatedCart(req.user._id);
    res.json({ items: populated.items });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/cart/:productId ───────────────────────────────────────────────

const removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found.' });

    cart.items = cart.items.filter(
      (i) => i.product.toString() !== req.params.productId
    );
    await cart.save();
    const populated = await populatedCart(req.user._id);
    res.json({ items: populated.items });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/cart ──────────────────────────────────────────────────────────

const clearCart = async (req, res, next) => {
  try {
    await Cart.findOneAndUpdate(
      { user: req.user._id },
      { items: [] },
      { upsert: true }
    );
    res.json({ items: [] });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };