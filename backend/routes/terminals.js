const express = require('express');
const router = express.Router();
const Terminal = require('../models/Terminal');
const auth = require('../middleware/auth');

// Get all terminals
router.get('/', auth, async (req, res) => {
  try {
    const terminals = await Terminal.find().populate('operator', 'name email');
    res.json(terminals);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get single terminal
router.get('/:id', auth, async (req, res) => {
  try {
    const terminal = await Terminal.findById(req.params.id).populate('operator', 'name email');
    if (!terminal) {
      return res.status(404).json({ message: 'Terminal not found' });
    }
    res.json(terminal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Create terminal (admin only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }

  try {
    const { serialNo, location } = req.body;
    const terminal = new Terminal({
      serialNo,
      location
    });
    await terminal.save();
    res.status(201).json(terminal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Assign operator to terminal
router.put('/:id/assign', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }

  try {
    const terminal = await Terminal.findByIdAndUpdate(
      req.params.id,
      { operator: req.body.operatorId },
      { new: true }
    ).populate('operator', 'name email');
    if (!terminal) {
      return res.status(404).json({ message: 'Terminal not found' });
    }
    res.json(terminal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

module.exports = router;