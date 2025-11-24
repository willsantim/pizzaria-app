const express = require('express');
const router = express.Router();
// const Product = require('../models/Product');
// const Category = require('../models/Category');

// =======================
// ROTA 1: GET /api/categorias (Listar todas as categorias)
// =======================
// router.get('/categorias', async (req, res) => {
//   try {
//     const categories = await Category.find().select('nome');
//     res.json(categories);
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).send('Erro no Servidor ao buscar categorias.');
//   }
// });

// =======================
// ROTA 2: GET /api/produtos (Listar todos os produtos, com filtro opcional)
// =======================
// Exemplo de uso: GET /api/produtos?categoriaId=65e1234567890abcdef12345
// router.get('/produtos', async (req, res) => {
//   try {
//     const { categoriaId } = req.query;
//     let products;

//     if (categoriaId) {
//       // Se um ID de categoria for fornecido, filtra por ela
//       products = await Product.find({ categoria: categoriaId });
//     } else {
//       // Caso contrário, lista todos os produtos
//       products = await Product.find();
//     }
    
//     // Popula a categoria para enviar o nome, mas não é estritamente necessário 
//     // se o app mobile apenas precisar do ID para filtrar
//     products = await Product.populate(products, { path: 'categoria', select: 'nome' });

//     res.json(products);
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).send('Erro no Servidor ao buscar produtos.');
//   }
// });

// Apenas uma rota simples de PING
router.get('/ping', (req, res) => {
  res.send('Menu Router is ALIVE!');
});

module.exports = router;