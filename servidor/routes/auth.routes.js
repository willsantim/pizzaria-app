const express = require('express');
const router = express.Router();
const { User } = require('../models');
//const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// =======================
// ROTA DE CADASTRO (POST /cadastro)
// =======================
router.post('/cadastro', async (req, res) => {
  const { nome, email, senha } = req.body;

  // Validação básica do lado do servidor
  if (!senha || typeof senha !== 'string' || senha.length < 6) {
    return res.status(400).json({ msg: 'Senha deve ter pelo menos 6 caracteres.' });
  }

  try {
    // 1. Verificar se o usuário já existe
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'Usuário já cadastrado com este e-mail.' });
    }

    // 2. Criar novo usuário
    user = new User({ nome, email, senha });

    // 3. Criptografar a senha antes de salvar
    const salt = await bcrypt.genSalt(10);
    user.senha = await bcrypt.hash(senha, salt);

    await user.save();

    res.status(201).json({ msg: 'Usuário registrado com sucesso!' });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erro no Servidor');
  }
});

// =======================
// ROTA DE LOGIN (POST /login)
// =======================
router.post('/login', async (req, res) => {
  const { email, senha } = req.body;

  try {
    // 1. Verificar se o usuário existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Credenciais inválidas.' });
    }

    // 2. Comparar a senha
    const isMatch = await bcrypt.compare(senha, user.senha);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Credenciais inválidas.' });
    }

    // 3. Gerar o Token JWT
    const payload = {
      user: {
        id: user.id
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' }, // Token expira em 1 hora
      (err, token) => {
        if (err) throw err;
        // Retorna o token para o cliente mobile
        res.json({ token }); 
      }
    );

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erro no Servidor');
  }
});

module.exports = router;