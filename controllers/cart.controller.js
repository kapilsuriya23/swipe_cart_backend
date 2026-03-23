const { CartItem, Product } = require('../models');

const cartWithProducts = (userId) =>
  CartItem.findAll({
    where:   { userId },
    include: [{ model: Product, as: 'product' }],
  });

// ── GET /api/cart ─────────────────────────────────────────────────────────────

const getCart = async (req, res, next) => {
  try {
    const items = await cartWithProducts(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/cart — Body: { productId, quantity } ────────────────────────────

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId)
      return res.status(400).json({ message: 'productId is required.' });

    const existing = await CartItem.findOne({
      where: { userId: req.user.id, productId },
    });

    if (existing) {
      existing.quantity += quantity;
      await existing.save();
    } else {
      await CartItem.create({ userId: req.user.id, productId, quantity });
    }

    const items = await cartWithProducts(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/cart/:productId — Body: { quantity } ────────────────────────────

const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1)
      return res.status(400).json({ message: 'Quantity must be at least 1.' });

    const item = await CartItem.findOne({
      where: { userId: req.user.id, productId: req.params.productId },
    });
    if (!item) return res.status(404).json({ message: 'Item not in cart.' });

    item.quantity = quantity;
    await item.save();

    const items = await cartWithProducts(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/cart/:productId ───────────────────────────────────────────────

const removeFromCart = async (req, res, next) => {
  try {
    await CartItem.destroy({
      where: { userId: req.user.id, productId: req.params.productId },
    });
    const items = await cartWithProducts(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/cart ──────────────────────────────────────────────────────────

const clearCart = async (req, res, next) => {
  try {
    await CartItem.destroy({ where: { userId: req.user.id } });
    res.json({ items: [] });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };