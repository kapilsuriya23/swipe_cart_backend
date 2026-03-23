const express = require('express');
const router  = express.Router();
const { getProducts, getProduct } = require('../controllers/products.controller');

// Products are public — no auth required
router.get('/',    getProducts);
router.get('/:id', getProduct);

module.exports = router;