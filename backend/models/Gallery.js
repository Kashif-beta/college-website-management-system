const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: { type: String, default: '' },
  imageUrl: { type: String, required: true },
  category: { type: String, enum: ['Events', 'Campus', 'Sports'], default: 'Campus' }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);