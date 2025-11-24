const jwt = require('jsonwebtoken');

// Middleware de autenticação JWT
const auth = (req, res, next) => {
  try {
    // 1. Obter o token do header Authorization
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ msg: 'Token não fornecido. Acesso negado.' });
    }

    // 2. Verificar e decodificar o token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user; // Adiciona os dados do usuário ao request

    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token inválido ou expirado.' });
  }
};

module.exports = auth;
