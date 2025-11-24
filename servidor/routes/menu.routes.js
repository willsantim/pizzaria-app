const express = require('express');
const router = express.Router();
const { Product, Category } = require('../models'); // <-- Cuidado: não use /index aqui
//const Product = require('../models/Product');
//const Category = require('../models/Category');

// =======================
// ROTA 1: GET /api/categorias (Listar todas as categorias)
// =======================
router.get('/categorias', async (req, res) => {
  try {
    const categories = await Category.find().select('nome');
    res.json(categories);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erro no Servidor ao buscar categorias.');
  }
});

// =======================
// ROTA 2: GET /api/produtos (Listar todos os produtos, com filtro opcional)
// =======================
router.get('/produtos', async (req, res) => {
  try {
    const { categoriaId } = req.query;
    let query = Product.find();

    if (categoriaId) {
      query = query.where('categoria').equals(categoriaId);
    }
    
    // Popula a categoria para enviar o nome
    const products = await query.populate({ path: 'categoria', select: 'nome' });

    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erro no Servidor ao buscar produtos.');
  }
});

module.exports = router;