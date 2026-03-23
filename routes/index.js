const express = require('express');
const { protect } = require('../middleware/auth');

// ── Cart ──────────────────────────────────────────────────────────────────────
const cartRouter = express.Router();
const { getCart, addToCart, updateCartItem, removeFromCart, clearCart } =
  require('../controllers/cart.controller');

cartRouter.use(protect);
cartRouter.get('/',              getCart);
cartRouter.post('/',             addToCart);
cartRouter.put('/:productId',    updateCartItem);
cartRouter.delete('/:productId', removeFromCart);
cartRouter.delete('/',           clearCart);

// ── Wishlist ──────────────────────────────────────────────────────────────────
const wishlistRouter = express.Router();
const { getWishlist, addToWishlist, removeFromWishlist, clearWishlist } =
  require('../controllers/wishlist.controller');

wishlistRouter.use(protect);
wishlistRouter.get('/',              getWishlist);
wishlistRouter.post('/',             addToWishlist);
wishlistRouter.delete('/:productId', removeFromWishlist);
wishlistRouter.delete('/',           clearWishlist);

// ── Orders ────────────────────────────────────────────────────────────────────
const ordersRouter = express.Router();
const { getOrders, getOrder, placeOrder } =
  require('../controllers/orders.controller');

ordersRouter.use(protect);
ordersRouter.get('/',    getOrders);
ordersRouter.post('/',   placeOrder);
ordersRouter.get('/:id', getOrder);

// ── Addresses ─────────────────────────────────────────────────────────────────
const addressRouter = express.Router();
const { getAddresses, addAddress, updateAddress, deleteAddress, setDefault } =
  require('../controllers/address.controller');

addressRouter.use(protect);
addressRouter.get('/',              getAddresses);
addressRouter.post('/',             addAddress);
addressRouter.put('/:id',           updateAddress);
addressRouter.delete('/:id',        deleteAddress);
addressRouter.patch('/:id/default', setDefault);

module.exports = { cartRouter, wishlistRouter, ordersRouter, addressRouter };