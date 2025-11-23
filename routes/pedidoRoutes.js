// URLs de Pedidos
const express = require('express');
const router = express.Router();
const PedidoController = require('../controllers/PedidoController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, PedidoController.criar);

router.get('/meus', authMiddleware, PedidoController.meusPedidos);

module.exports = router;