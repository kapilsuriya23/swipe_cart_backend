const { Product } = require('../models');
const { Op }      = require('sequelize');

// ── GET /api/products ─────────────────────────────────────────────────────────
// ?section=mens  ?q=hoodie  ?category=Hoodies

const getProducts = async (req, res, next) => {
  try {
    const { section, q, category } = req.query;
    const where = {};

    if (section && section !== 'all') where.section  = section;
    if (category)                      where.category = category;
    if (q) {
      where[Op.or] = [
        { name:     { [Op.iLike]: `%${q}%` } },
        { brand:    { [Op.iLike]: `%${q}%` } },
        { category: { [Op.iLike]: `%${q}%` } },
        { section:  { [Op.iLike]: `%${q}%` } },
      ];
    }

    const products = await Product.findAll({
      where,
      order: [['created_at', 'DESC']],
    });

    res.json({ products });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/products/:id ─────────────────────────────────────────────────────

const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ product });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProduct };