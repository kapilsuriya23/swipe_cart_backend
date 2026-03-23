const { Address } = require('../models');

// ── GET /api/addresses ────────────────────────────────────────────────────────

const getAddresses = async (req, res, next) => {
  try {
    const addresses = await Address.findAll({
      where: { userId: req.user.id },
      order: [['is_default', 'DESC'], ['created_at', 'ASC']],
    });
    res.json({ addresses });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/addresses ───────────────────────────────────────────────────────

const addAddress = async (req, res, next) => {
  try {
    const { label, fullName, phone, line1, line2, city, state, postalCode, country } = req.body;

    if (!fullName || !phone || !line1 || !city || !state || !postalCode || !country)
      return res.status(400).json({ message: 'Please fill in all required fields.' });

    // First address → auto default
    const count     = await Address.count({ where: { userId: req.user.id } });
    const isDefault = count === 0;

    const address = await Address.create({
      userId: req.user.id,
      label:  label || 'Home',
      fullName, phone, line1, line2: line2 || '',
      city, state, postalCode, country, isDefault,
    });

    res.status(201).json({ address });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/addresses/:id ────────────────────────────────────────────────────

const updateAddress = async (req, res, next) => {
  try {
    const address = await Address.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!address) return res.status(404).json({ message: 'Address not found.' });

    const fields = ['label', 'fullName', 'phone', 'line1', 'line2',
                    'city', 'state', 'postalCode', 'country'];
    fields.forEach((f) => { if (req.body[f] !== undefined) address[f] = req.body[f]; });

    await address.save();
    res.json({ address });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/addresses/:id ─────────────────────────────────────────────────

const deleteAddress = async (req, res, next) => {
  try {
    const address = await Address.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!address) return res.status(404).json({ message: 'Address not found.' });

    const wasDefault = address.isDefault;
    await address.destroy();

    // Promote next address to default if needed
    if (wasDefault) {
      const next_ = await Address.findOne({ where: { userId: req.user.id } });
      if (next_) { next_.isDefault = true; await next_.save(); }
    }

    res.json({ message: 'Address deleted.' });
  } catch (err) {
    next(err);
  }
};

// ── PATCH /api/addresses/:id/default ─────────────────────────────────────────

const setDefault = async (req, res, next) => {
  try {
    // Unset all defaults first
    await Address.update(
      { isDefault: false },
      { where: { userId: req.user.id } }
    );

    const address = await Address.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!address) return res.status(404).json({ message: 'Address not found.' });

    address.isDefault = true;
    await address.save();
    res.json({ address });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAddresses, addAddress, updateAddress, deleteAddress, setDefault };