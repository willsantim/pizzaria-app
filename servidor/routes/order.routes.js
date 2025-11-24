const express = require('express');
const router = express.Router();
const { Order } = require('../models');
const auth = require('../middleware/auth.middleware'); // Importa o middleware de autenticação

// =======================
// ROTA 1: POST /api/pedidos (Criar Novo Pedido)
// Rota Protegida (requer Token JWT)
// =======================
router.post('/pedidos', auth, async (req, res) => {
    // req.user.id é adicionado pelo middleware de autenticação
    const usuario = req.user.id;
    const { itens, valor_total } = req.body; 

    // Validação básica
    if (!itens || itens.length === 0 || !valor_total) {
        return res.status(400).json({ msg: 'Dados do pedido inválidos.' });
    }

    try {
        const novoPedido = new Order({
            usuario,
            itens,
            valor_total
        });

        await novoPedido.save();
        
        // Retorna o ID do pedido para o cliente acompanhar
        res.status(201).json({ 
            msg: 'Pedido criado com sucesso!', 
            pedidoId: novoPedido._id,
            status: novoPedido.status 
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no Servidor ao criar pedido.');
    }
});


// =======================
// ROTA 2: GET /api/pedidos/cliente (Listar todos os pedidos do usuário logado)
// Rota Protegida
// =======================
router.get('/pedidos/cliente', auth, async (req, res) => {
    try {
        const pedidos = await Order.find({ usuario: req.user.id })
                                    .sort({ data_pedido: -1 }) // Ordena do mais recente
                                    .select('-__v'); // Remove o campo __v do MongoDB

        res.json(pedidos);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no Servidor ao buscar pedidos.');
    }
});

module.exports = router;