const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  nome: { type: String, required: true, unique: true },
  data_criacao: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Category', CategorySchema);