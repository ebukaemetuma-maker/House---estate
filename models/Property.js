const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['terrace', 'duplex', 'bungalow', 'flats'],
    lowercase: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  features: [{
    type: String,
    trim: true
  }],
  images: [{
    type: String, // URLs to images
    trim: true
  }],
  bedrooms: {
    type: Number,
    min: 1
  },
  bathrooms: {
    type: Number,
    min: 1
  },
  area: {
    type: Number, // in square meters
    min: 0
  },
  location: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['available', 'sold', 'reserved'],
    default: 'available'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
propertySchema.index({ type: 1, price: 1, isActive: 1 });

module.exports = mongoose.model('Property', propertySchema);