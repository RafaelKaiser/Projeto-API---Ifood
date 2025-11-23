// db/seeds/001_dados_iniciais.js - Dados Iniciais para Testes
exports.seed = async function(knex) {
    // Limpar tabelas (com tratamento de erro)
    try {
      await knex('pedido_itens').del();
      await knex('pedidos').del();
      await knex('itens_cardapio').del();
      await knex('restaurantes').del();
      await knex('usuarios').del();
    } catch (error) {
      // Ignora erro se tabelas estiverem vazias
      console.log('Tabelas já estão vazias ou não existem ainda.');
    }
  
    // Inserir restaurantes
    await knex('restaurantes').insert([
      { id: 1, nome: 'Pizzaria Bella', tipo_cozinha: 'Italiana' },
      { id: 2, nome: 'Burguer King', tipo_cozinha: 'Fast Food' },
      { id: 3, nome: 'Sushi Master', tipo_cozinha: 'Japonesa' }
    ]);
  
    // Inserir itens do cardápio (preços em centavos)
    await knex('itens_cardapio').insert([
      // Pizzaria Bella
      { id: 1, nome: 'Pizza Margherita', descricao: 'Molho, mussarela, tomate', preco: 3500, restaurante_id: 1 },
      { id: 2, nome: 'Pizza Calabresa', descricao: 'Molho, mussarela, calabresa', preco: 4000, restaurante_id: 1 },
      { id: 3, nome: 'Refrigerante Lata', descricao: 'Coca-Cola 350ml', preco: 500, restaurante_id: 1 },
      
      // Burguer King
      { id: 4, nome: 'Whopper', descricao: 'Hambúrguer clássico', preco: 2500, restaurante_id: 2 },
      { id: 5, nome: 'Batata Frita G', descricao: 'Batata frita grande', preco: 1200, restaurante_id: 2 },
      
      // Sushi Master
      { id: 6, nome: 'Combo 20 peças', descricao: 'Mix de sushis e sashimis', preco: 5500, restaurante_id: 3 },
      { id: 7, nome: 'Hot Roll', descricao: '8 unidades empanadas', preco: 3200, restaurante_id: 3 }
    ]);
  };