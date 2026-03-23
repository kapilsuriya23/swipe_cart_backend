const { WishlistItem, Product } = require('../models');

const wishlistWithProducts = (userId) =>
  WishlistItem.findAll({
    where:   { userId },
    include: [{ model: Product, as: 'product' }],
  });

// ── GET /api/wishlist ─────────────────────────────────────────────────────────

const getWishlist = async (req, res, next) => {
  try {
    const items = await wishlistWithProducts(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/wishlist — Body: { productId } ──────────────────────────────────

const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId)
      return res.status(400).json({ message: 'productId is required.' });

    const exists = await WishlistItem.findOne({
      where: { userId: req.user.id, productId },
    });
    if (!exists) {
      await WishlistItem.create({ userId: req.user.id, productId });
    }

    const items = await wishlistWithProducts(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/wishlist/:productId ──────────────────────────────────────────

const removeFromWishlist = async (req, res, next) => {
  try {
    await WishlistItem.destroy({
      where: { userId: req.user.id, productId: req.params.productId },
    });
    const items = await wishlistWithProducts(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/wishlist ──────────────────────────────────────────────────────

const clearWishlist = async (req, res, next) => {
  try {
    await WishlistItem.destroy({ where: { userId: req.user.id } });
    res.json({ items: [] });
  } catch (err) {
    next(err);
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist, clearWishlist };