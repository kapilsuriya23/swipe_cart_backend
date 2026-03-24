const { Order, OrderItem, CartItem, Product } = require('../models');

// ── GET /api/orders ───────────────────────────────────────────────────────────

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where:   { userId: req.user.id },
      include: [{ model: OrderItem, as: 'items' }],
      order:   [['created_at', 'DESC']],
    });
    res.json({ orders });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/orders/:id ───────────────────────────────────────────────────────

const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      where:   { id: req.params.id, userId: req.user.id },
      include: [{ model: OrderItem, as: 'items' }],
    });
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/orders ──────────────────────────────────────────────────────────
// Body: { address, paymentMethod, items: [{ productId, name, price, imageUrl, quantity }] }
// Flutter passes cart items directly — no need to read from DB cart table

const placeOrder = async (req, res, next) => {
  try {
    const { address, paymentMethod = 'COD', items: clientItems } = req.body;

    if (!address) {
      return res.status(400).json({ message: 'Delivery address is required.' });
    }

    let orderItemsData = [];

    // ── Strategy 1: Use items sent directly from Flutter ─────────────────
    if (clientItems && Array.isArray(clientItems) && clientItems.length > 0) {
      orderItemsData = clientItems.map((item) => ({
        productId: parseInt(item.productId) || item.productId,
        name:      item.name,
        price:     parseFloat(item.price),
        imageUrl:  item.imageUrl || '',
        quantity:  parseInt(item.quantity) || 1,
      }));
    }
    // ── Strategy 2: Fall back to DB cart ─────────────────────────────────
    else {
      const cartItems = await CartItem.findAll({
        where:   { userId: req.user.id },
        include: [{ model: Product, as: 'product' }],
      });

      if (!cartItems.length) {
        return res.status(400).json({ message: 'Cart is empty.' });
      }

      orderItemsData = cartItems.map((item) => ({
        productId: item.product.id,
        name:      item.product.name,
        price:     item.product.price,
        imageUrl:  item.product.imageUrl || '',
        quantity:  item.quantity,
      }));
    }

    if (!orderItemsData.length) {
      return res.status(400).json({ message: 'No items to order.' });
    }

    // Calculate total
    const subtotal = orderItemsData.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );
    const shipping = subtotal > 999 ? 0 : 99;
    const total    = parseFloat((subtotal + shipping).toFixed(2));

    // Create order
    const order = await Order.create({
      userId:          req.user.id,
      total,
      paymentMethod,
      status:          'Processing',
      addressSnapshot: address,
    });

    // Create order items
    const itemsWithOrderId = orderItemsData.map((item) => ({
      ...item,
      orderId: order.id,
    }));
    await OrderItem.bulkCreate(itemsWithOrderId);

    // Clear DB cart (best effort)
    try {
      await CartItem.destroy({ where: { userId: req.user.id } });
    } catch (_) {}

    // Return full order
    const fullOrder = await Order.findOne({
      where:   { id: order.id },
      include: [{ model: OrderItem, as: 'items' }],
    });

    res.status(201).json({ order: fullOrder });
  } catch (err) {
    console.error('placeOrder error:', err);
    next(err);
  }
};

module.exports = { getOrders, getOrder, placeOrder };