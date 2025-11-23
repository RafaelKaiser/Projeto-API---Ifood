// URLs de Restaurantes
const express = require('express');
const router = express.Router();
const RestauranteController = require('../controllers/RestauranteController');

router.get('/', RestauranteController.listar);

router.get('/:id/cardapio', RestauranteController.cardapio);

module.exports = router;