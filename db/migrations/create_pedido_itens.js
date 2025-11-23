// Tabela Principal de Itens do Pedido (Histórico de Preços)
exports.up = function(knex) {
    return knex.schema.createTable('pedido_itens', (table) => {
      table.increments('id').primary();

      table.integer('pedido_id').notNullable()
        .references('id').inTable('pedidos')
        .onDelete('CASCADE');

      table.integer('item_id').notNullable()
        .references('id').inTable('itens_cardapio')
        .onDelete('CASCADE');
        
      table.integer('quantidade').notNullable();
      table.integer('preco_unitario').notNullable(); // Preço histórico em centavos
      table.timestamp('criado_em').defaultTo(knex.fn.now());
    });
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTable('pedido_itens');
  };