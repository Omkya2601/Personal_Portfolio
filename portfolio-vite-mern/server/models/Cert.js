const mongoose = require('mongoose');
const CertSchema = new mongoose.Schema({
  title: String,
  filename: String,
  originalName: String,
  mimeType: String,
  uploadedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Cert', CertSchema);
