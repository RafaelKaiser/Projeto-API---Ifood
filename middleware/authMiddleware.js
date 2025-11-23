// Middleware de Autenticação JWT
const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  // Buscar o token
  const authHeader = req.headers['authorization'];
  
  if (!authHeader) {
    return res.status(401).json({ erro: 'Token não fornecido.' });
  }

  // Separar "Bearer" do token
  const token = authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ erro: 'Token mal formatado.' });
  }

  // Verificacão de validade do token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Salva o ID do usuário na requisição
    req.usuarioId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ erro: 'Token inválido ou expirado.' });
  }
}

module.exports = authMiddleware;