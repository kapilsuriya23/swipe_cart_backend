const Product = require('../models/Product');

// ── GET /api/products ─────────────────────────────────────────────────────────
// Query params: ?section=mens  ?q=shirt  ?category=Hoodies

const getProducts = async (req, res, next) => {
  try {
    const { section, q, category } = req.query;
    const filter = {};

    if (section && section !== 'all') filter.section = section;
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json({ products });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/products/:id ─────────────────────────────────────────────────────

const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ product });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProduct };