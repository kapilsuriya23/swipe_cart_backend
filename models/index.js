const { sequelize } = require('../config/db');
const { DataTypes } = require('sequelize');

// ── User ──────────────────────────────────────────────────────────────────────

const User = sequelize.define('User', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  name: {
    type:      DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type:      DataTypes.STRING,
    allowNull: false,
    unique:    true,
    validate:  { isEmail: true },
  },
  password: {
    type:         DataTypes.STRING,
    defaultValue: '',
  },
  isGoogleUser: {
    type:         DataTypes.BOOLEAN,
    defaultValue: false,
    field:        'is_google_user',
  },
  photoUrl: {
    type:         DataTypes.STRING,
    defaultValue: '',
    field:        'photo_url',
  },
  firebaseUid: {
    type:         DataTypes.STRING,
    defaultValue: '',
    field:        'firebase_uid',
  },
}, {
  tableName:  'users',
  timestamps: true,
  underscored: true,
});

// ── Product ───────────────────────────────────────────────────────────────────

const Product = sequelize.define('Product', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  name:     { type: DataTypes.STRING,  allowNull: false },
  price:    { type: DataTypes.FLOAT,   allowNull: false },
  imageUrl: { type: DataTypes.STRING,  allowNull: false, field: 'image_url' },
  images:   { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
  description: { type: DataTypes.TEXT, allowNull: false },
  category: { type: DataTypes.STRING,  allowNull: false },
  brand:    { type: DataTypes.STRING,  allowNull: false },
  section:  {
    type:     DataTypes.ENUM('mens', 'womens', 'boys', 'girls', 'footwear', 'accessories'),
    allowNull: false,
  },
  colors: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: ['Black'] },
}, {
  tableName:   'products',
  timestamps:  true,
  underscored: true,
});

// ── Address ───────────────────────────────────────────────────────────────────

const Address = sequelize.define('Address', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  label:      { type: DataTypes.STRING, defaultValue: 'Home' },
  fullName:   { type: DataTypes.STRING, allowNull: false, field: 'full_name' },
  phone:      { type: DataTypes.STRING, allowNull: false },
  line1:      { type: DataTypes.STRING, allowNull: false },
  line2:      { type: DataTypes.STRING, defaultValue: '' },
  city:       { type: DataTypes.STRING, allowNull: false },
  state:      { type: DataTypes.STRING, allowNull: false },
  postalCode: { type: DataTypes.STRING, allowNull: false, field: 'postal_code' },
  country:    { type: DataTypes.STRING, allowNull: false },
  isDefault:  { type: DataTypes.BOOLEAN, defaultValue: false, field: 'is_default' },
}, {
  tableName:   'addresses',
  timestamps:  true,
  underscored: true,
});

// ── Cart ──────────────────────────────────────────────────────────────────────

const CartItem = sequelize.define('CartItem', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, {
  tableName:   'cart_items',
  timestamps:  true,
  underscored: true,
});

// ── Wishlist ──────────────────────────────────────────────────────────────────

const WishlistItem = sequelize.define('WishlistItem', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
}, {
  tableName:   'wishlist_items',
  timestamps:  true,
  underscored: true,
});

// ── Order ─────────────────────────────────────────────────────────────────────

const Order = sequelize.define('Order', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  total:  { type: DataTypes.FLOAT,  allowNull: false },
  status: {
    type:         DataTypes.ENUM('Processing', 'Shipped', 'Delivered', 'Cancelled'),
    defaultValue: 'Processing',
  },
  paymentMethod: {
    type:         DataTypes.ENUM('Card', 'UPI', 'COD'),
    defaultValue: 'COD',
    field:        'payment_method',
  },
  // Store address snapshot as JSON so it persists even if address is deleted
  addressSnapshot: {
    type:  DataTypes.JSONB,
    field: 'address_snapshot',
  },
}, {
  tableName:   'orders',
  timestamps:  true,
  underscored: true,
});

// ── OrderItem ─────────────────────────────────────────────────────────────────

const OrderItem = sequelize.define('OrderItem', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  name:     { type: DataTypes.STRING, allowNull: false },
  price:    { type: DataTypes.FLOAT,  allowNull: false },
  imageUrl: { type: DataTypes.STRING, field: 'image_url' },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
}, {
  tableName:   'order_items',
  timestamps:  false,
  underscored: true,
});

// ── Associations ──────────────────────────────────────────────────────────────

// User → Addresses
User.hasMany(Address,     { foreignKey: 'user_id', onDelete: 'CASCADE' });
Address.belongsTo(User,   { foreignKey: 'user_id' });

// User → CartItems ← Product
User.hasMany(CartItem,    { foreignKey: 'user_id', onDelete: 'CASCADE' });
CartItem.belongsTo(User,  { foreignKey: 'user_id' });
Product.hasMany(CartItem, { foreignKey: 'product_id', onDelete: 'CASCADE' });
CartItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

// User → WishlistItems ← Product
User.hasMany(WishlistItem,    { foreignKey: 'user_id', onDelete: 'CASCADE' });
WishlistItem.belongsTo(User,  { foreignKey: 'user_id' });
Product.hasMany(WishlistItem, { foreignKey: 'product_id', onDelete: 'CASCADE' });
WishlistItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

// User → Orders → OrderItems ← Product
User.hasMany(Order,         { foreignKey: 'user_id', onDelete: 'CASCADE' });
Order.belongsTo(User,       { foreignKey: 'user_id' });
Order.hasMany(OrderItem,    { foreignKey: 'order_id', as: 'items', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order,  { foreignKey: 'order_id' });
Product.hasMany(OrderItem,  { foreignKey: 'product_id' });
OrderItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

module.exports = { User, Product, Address, CartItem, WishlistItem, Order, OrderItem };