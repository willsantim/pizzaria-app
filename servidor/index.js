// Importações
require('dotenv').config(); // Carrega as variáveis de ambiente
const express = require('express');
const mongoose = require('mongoose');

// ==================================
// FIX: LIMPAR CACHE DE MODELOS MONGOOSE
mongoose.models = {}; 
// ==================================

const app = express();
const PORT = process.env.PORT || 3333;

// 1. Conexão com o Banco de Dados (MongoDB)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado com sucesso!'))
  .catch(err => {
    console.error('--- ERRO FATAL DE CONEXÃO COM O MONGODB ---');
    console.error('Verifique o .env e se o MongoDB está rodando.');
    console.error('Detalhes do Erro:', err.message);
    process.exit(1); // Força a saída do processo
  }); // <-- CHAVE DE FECHAMENTO (}) E PONTO E VÍRGULA (;) ADICIONADOS AQUI

// 2. Middlewares
// Permite que o Express leia JSON no corpo das requisições
app.use(express.json());

// 3. Rotas de Autenticação
app.use('/api', require('./routes/auth.routes')); // <-- COMANDO 'node index.js' REMOVIDO AQUI
app.use('/api', require('./routes/menu.routes')); // <-- NOVA ROTA ADICIONADA AQUI
app.use('/api', require('./routes/order.routes')); // <-- ROTA DE PEDIDOS ADICIONADA

// Rota de teste
app.get('/', (req, res) => {
  res.send('Servidor Pizzaria Rodando!');
});

// 4. Iniciar o Servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});