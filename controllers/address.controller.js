const Address = require('../models/Address');

// ── GET /api/addresses ────────────────────────────────────────────────────────

const getAddresses = async (req, res, next) => {
  try {
    const addresses = await Address.find({ user: req.user._id }).sort({ isDefault: -1 });
    res.json({ addresses });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/addresses ───────────────────────────────────────────────────────

const addAddress = async (req, res, next) => {
  try {
    const { label, fullName, phone, line1, line2, city, state, postalCode, country } = req.body;

    if (!fullName || !phone || !line1 || !city || !state || !postalCode || !country) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    // Check if this is the first address → auto set as default
    const count = await Address.countDocuments({ user: req.user._id });
    const isDefault = count === 0;

    const address = await Address.create({
      user: req.user._id,
      label: label || 'Home',
      fullName, phone, line1, line2, city, state, postalCode, country,
      isDefault,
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
      _id:  req.params.id,
      user: req.user._id,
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
    const address = await Address.findOneAndDelete({
      _id:  req.params.id,
      user: req.user._id,
    });
    if (!address) return res.status(404).json({ message: 'Address not found.' });

    // If deleted address was default, promote next one
    if (address.isDefault) {
      const next_ = await Address.findOne({ user: req.user._id });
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
    await Address.updateMany({ user: req.user._id }, { isDefault: false });
    const address = await Address.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { isDefault: true },
      { new: true }
    );
    if (!address) return res.status(404).json({ message: 'Address not found.' });
    res.json({ address });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAddresses, addAddress, updateAddress, deleteAddress, setDefault };