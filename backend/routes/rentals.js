const express = require('express');
const router = express.Router();
const Rental = require('../models/Rental');

router.get('/', async (req, res) => {
  try {
    const rentals = await Rental.find();
    res.json(rentals);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const rental = new Rental(req.body);
    await rental.save();
    res.status(201).json({ message: 'Rental created', rental });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const rental = await Rental.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ message: 'Status updated', rental });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;