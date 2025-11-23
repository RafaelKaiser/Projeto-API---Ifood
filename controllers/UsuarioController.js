// Lógica de Usuários
const db = require('../db/connection');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Cadastrando novo usuário
class UsuarioController {
  async cadastro(req, res) {
    try {
      const { email, senha } = req.body;

      // Etapa de Validação
      if (!email || !senha) {
        return res.status(400).json({ erro: 'Email e senha são obrigatórios.' });
      }

      // Criptografar a senha
      const saltRounds = 10;
      const senhaHash = await bcrypt.hash(senha, saltRounds);

      // Inserir usuário
      const [novoUsuario] = await db('usuarios')
        .insert({ email, senha: senhaHash })
        .returning(['id', 'email']);

      res.status(201).json(novoUsuario);
    } catch (error) {
      if (error.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ erro: 'Este email já está cadastrado.' });
      }
      res.status(500).json({ erro: 'Erro no servidor: ' + error.message });
    }
  }

  // Login de usuário
  async login(req, res) {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        return res.status(400).json({ erro: 'Email e senha são obrigatórios.' });
      }

      // Buscar usuário
      const usuario = await db('usuarios').where({ email }).first();

      if (!usuario) {
        return res.status(401).json({ erro: 'Credenciais inválidas.' });
      }

      // Verificamos a senha
      const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

      if (!senhaCorreta) {
        return res.status(401).json({ erro: 'Credenciais inválidas.' });
      }

      // Gerando o token JWT
      const payload = { id: usuario.id, email: usuario.email };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });

      res.status(200).json({
        mensagem: 'Login realizado com sucesso!',
        token: token
      });
    } catch (error) {
      res.status(500).json({ erro: 'Erro no servidor: ' + error.message });
    }
  }
}

module.exports = new UsuarioController();