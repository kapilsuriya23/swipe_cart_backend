const Wishlist = require('../models/Wishlist');

const populatedWishlist = (userId) =>
  Wishlist.findOne({ user: userId }).populate('products');

// ── GET /api/wishlist ─────────────────────────────────────────────────────────

const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await populatedWishlist(req.user._id);
    res.json({ products: wishlist ? wishlist.products : [] });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/wishlist ────────────────────────────────────────────────────────
// Body: { productId }

const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId is required.' });

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) wishlist = new Wishlist({ user: req.user._id, products: [] });

    if (!wishlist.products.map(String).includes(productId)) {
      wishlist.products.push(productId);
      await wishlist.save();
    }

    const populated = await populatedWishlist(req.user._id);
    res.json({ products: populated.products });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/wishlist/:productId ──────────────────────────────────────────

const removeFromWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) return res.status(404).json({ message: 'Wishlist not found.' });

    wishlist.products = wishlist.products.filter(
      (p) => p.toString() !== req.params.productId
    );
    await wishlist.save();
    const populated = await populatedWishlist(req.user._id);
    res.json({ products: populated.products });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/wishlist ──────────────────────────────────────────────────────

const clearWishlist = async (req, res, next) => {
  try {
    await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { products: [] },
      { upsert: true }
    );
    res.json({ products: [] });
  } catch (err) {
    next(err);
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist, clearWishlist };