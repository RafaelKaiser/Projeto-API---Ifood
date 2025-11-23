// Servidor Principal
require('dotenv').config(); // Carregar variáveis de ambiente

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

// Importar rotas
const usuarioRoutes = require('./routes/usuarioRoutes');
const restauranteRoutes = require('./routes/restauranteRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de segurança
app.use(helmet());
app.use(cors());

// Middleware para JSON
app.use(express.json());

// Configurar rotas
app.use('/usuarios', usuarioRoutes);
app.use('/restaurantes', restauranteRoutes);
app.use('/pedidos', pedidoRoutes);

// Rota de teste
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Pedidos - AP2 Backend rodando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});