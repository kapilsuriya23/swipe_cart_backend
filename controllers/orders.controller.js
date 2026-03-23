const { Order, OrderItem, CartItem, Product } = require('../models');

// ── GET /api/orders ───────────────────────────────────────────────────────────

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where:   { userId: req.user.id },
      include: [{
        model:   OrderItem,
        as:      'items',
      }],
      order: [['created_at', 'DESC']],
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

const placeOrder = async (req, res, next) => {
  try {
    const { address, paymentMethod = 'COD' } = req.body;

    if (!address) {
      return res.status(400).json({ message: 'Delivery address is required.' });
    }

    // Get cart items with product details
    const cartItems = await CartItem.findAll({
      where:   { userId: req.user.id },
      include: [{ model: Product, as: 'product' }],
    });

    if (!cartItems.length) {
      return res.status(400).json({ message: 'Cart is empty.' });
    }

    // Validate all products loaded correctly
    const invalidItem = cartItems.find((i) => !i.product);
    if (invalidItem) {
      return res.status(400).json({ message: 'Some cart items are invalid.' });
    }

    // Calculate total
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity, 0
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

    // Create order items with explicit field mapping
    const orderItemsData = cartItems.map((item) => ({
      orderId:   order.id,
      productId: item.product.id,
      name:      item.product.name,
      price:     item.product.price,
      imageUrl:  item.product.imageUrl,   // Sequelize maps this to image_url column
      quantity:  item.quantity,
    }));

    await OrderItem.bulkCreate(orderItemsData);

    // Clear the cart
    await CartItem.destroy({ where: { userId: req.user.id } });

    // Return the full order with items
    const fullOrder = await Order.findOne({
      where:   { id: order.id },
      include: [{ model: OrderItem, as: 'items' }],
    });

    res.status(201).json({ order: fullOrder });
  } catch (err) {
    console.error('Place order error:', err);
    next(err);
  }
};

module.exports = { getOrders, getOrder, placeOrder };