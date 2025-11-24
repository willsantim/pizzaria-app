const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  itens: [
    {
      produto_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
      },
      nome: String,
      preco: Number,
      quantidade: Number
    }
  ],
  valor_total: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: 'Recebido',
    enum: ['Recebido', 'Em Preparação', 'Saiu para Entrega', 'Entregue', 'Cancelado']
  },
  data_pedido: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', OrderSchema);
