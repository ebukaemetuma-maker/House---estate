const express = require('express');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const Inquiry = require('../models/Inquiry');

const router = express.Router();

// Configure nodemailer
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// POST /api/inquiries - Create new inquiry
router.post('/', [
  body('name').trim().isLength({ min: 1 }).withMessage('Name is required'),
  body('phone').trim().isLength({ min: 10 }).withMessage('Valid phone number is required'),
  body('message').trim().isLength({ min: 1 }).withMessage('Message is required'),
  body('email').optional().isEmail().withMessage('Valid email is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const inquiry = new Inquiry(req.body);
    await inquiry.save();

    // Send email notification
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
        subject: 'New Property Inquiry - Emetuma Estate',
        html: `
          <h2>New Property Inquiry</h2>
          <p><strong>Name:</strong> ${inquiry.name}</p>
          <p><strong>Phone:</strong> ${inquiry.phone}</p>
          <p><strong>Email:</strong> ${inquiry.email || 'Not provided'}</p>
          <p><strong>Property:</strong> ${inquiry.propertyName || 'General inquiry'}</p>
          <p><strong>Message:</strong></p>
          <p>${inquiry.message}</p>
          <p><strong>Received:</strong> ${new Date().toLocaleString()}</p>
        `
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: inquiry
    });
  } catch (error) {
    console.error('Error creating inquiry:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// GET /api/inquiries - Get all inquiries (admin only)
router.get('/', async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (status) filter.status = status;

    const inquiries = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Inquiry.countDocuments(filter);

    res.json({
      success: true,
      data: inquiries,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// PUT /api/inquiries/:id - Update inquiry status (admin only)
router.put('/:id', async (req, res) => {
  try {
    const { status, notes } = req.body;

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true }
    );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        error: 'Inquiry not found'
      });
    }

    res.json({
      success: true,
      data: inquiry
    });
  } catch (error) {
    console.error('Error updating inquiry:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// POST /api/inquiries/whatsapp - Handle WhatsApp inquiries
router.post('/whatsapp', [
  body('name').trim().isLength({ min: 1 }).withMessage('Name is required'),
  body('phone').trim().isLength({ min: 10 }).withMessage('Valid phone number is required'),
  body('message').trim().isLength({ min: 1 }).withMessage('Message is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const inquiry = new Inquiry({
      ...req.body,
      source: 'whatsapp'
    });
    await inquiry.save();

    // Send WhatsApp redirect URL
    const whatsappNumber = process.env.WHATSAPP_NUMBER || '2348068930145';
    const text = `Hello, my name is ${inquiry.name}.\nPhone: ${inquiry.phone}\nMessage: ${inquiry.message}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    res.json({
      success: true,
      message: 'Inquiry submitted successfully',
      whatsappUrl,
      data: inquiry
    });
  } catch (error) {
    console.error('Error creating WhatsApp inquiry:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

module.exports = router;