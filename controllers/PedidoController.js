// Lógica de Pedidos
const db = require('../db/connection');

class PedidoController {
  async criar(req, res) {
    const trx = await db.transaction(); 

    try {
      const { restaurante_id, itens } = req.body;
      const usuarioId = req.usuarioId; // Vem do middleware

      // Etapa de Validação
      if (!restaurante_id || !itens || itens.length === 0) {
        await trx.rollback();
        return res.status(400).json({ erro: 'Restaurante e itens são obrigatórios.' });
      }

      // Calculamos o valor total consultando preços reais no banco
      let valorTotal = 0;
      const itensPedido = [];

      for (const itemSolicitado of itens) {
        const { item_id, quantidade } = itemSolicitado;

        if (!item_id || !quantidade || quantidade <= 0) {
          await trx.rollback();
          return res.status(400).json({ erro: 'Item ou quantidade inválidos.' });
        }

        // Buscar o preço real no Banco, já que não podemos confiar no FrontEnd
        const itemReal = await trx('itens_cardapio')
          .where({ id: item_id, restaurante_id: restaurante_id })
          .first();

        if (!itemReal) {
          await trx.rollback();
          return res.status(404).json({ erro: `Item ${item_id} não encontrado neste restaurante.` });
        }

        // Calcular subtotal com preço real
        const precoReal = itemReal.preco;
        const subtotal = precoReal * quantidade;
        valorTotal += subtotal;

        // Guardar para inserir depois
        itensPedido.push({
          item_id: item_id,
          quantidade: quantidade,
          preco_unitario: precoReal 
        });
      }

      // Inserir pedido principal
      const [pedidoId] = await trx('pedidos').insert({
        usuario_id: usuarioId,
        restaurante_id: restaurante_id,
        valor_total: valorTotal,
        status: 'Pendente'
      }).returning('id');

      // Inserir itens do pedido
      const itensPedidoCompleto = itensPedido.map(item => ({
        pedido_id: pedidoId,
        item_id: item.item_id,
        quantidade: item.quantidade,
        preco_unitario: item.preco_unitario
      }));

      await trx('pedido_itens').insert(itensPedidoCompleto);

      // Confirmar transação
      await trx.commit();

      res.status(201).json({
        mensagem: 'Pedido criado com sucesso!',
        pedido: {
          id: pedidoId,
          usuario_id: usuarioId,
          restaurante_id: restaurante_id,
          valor_total: valorTotal,
          status: 'Pendente',
          itens: itensPedido
        }
      });

    } catch (error) {
      await trx.rollback();
      res.status(500).json({ erro: 'Erro ao processar pedido: ' + error.message });
    }
  }

  // Listar pedidos do usuário logado
  async meusPedidos(req, res) {
    try {
      const usuarioId = req.usuarioId;

      // Buscar pedidos do usuário
      const pedidos = await db('pedidos')
        .where({ usuario_id: usuarioId })
        .select('*')
        .orderBy('data_criacao', 'desc');

      // Irá buscar os itens para cada tipo
      const pedidosCompletos = [];

      for (const pedido of pedidos) {
        const itens = await db('pedido_itens')
          .where({ pedido_id: pedido.id })
          .join('itens_cardapio', 'pedido_itens.item_id', 'itens_cardapio.id')
          .select(
            'pedido_itens.quantidade',
            'pedido_itens.preco_unitario',
            'itens_cardapio.nome'
          );

        pedidosCompletos.push({
          ...pedido,
          itens: itens
        });
      }

      res.json(pedidosCompletos);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar pedidos: ' + error.message });
    }
  }
}

module.exports = new PedidoController();