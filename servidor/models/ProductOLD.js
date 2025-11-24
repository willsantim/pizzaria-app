const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  descricao: { type: String, required: true },
  preco: { type: Number, required: true },
  categoria: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category', // Referência ao modelo Category
    required: true
  },
  foto_base64: { type: String, required: true }, // String da imagem em Base64
  data_cadastro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);