// Lógica de Restaurantes
const db = require('../db/connection');

// Listar todos os restaurantes
class RestauranteController {
  async listar(req, res) {
    try {
      const restaurantes = await db('restaurantes').select('*');
      res.json(restaurantes);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar restaurantes.' });
    }
  }

  // Listar cardápio de um restaurante específico
  async cardapio(req, res) {
    try {
      const { id } = req.params;

      const itens = await db('itens_cardapio')
        .where({ restaurante_id: id })
        .select('*');

      res.json(itens);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar cardápio.' });
    }
  }
}

module.exports = new RestauranteController();