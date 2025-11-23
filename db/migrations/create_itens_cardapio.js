// Tabela de Itens do Cardápio
exports.up = function(knex) {
    return knex.schema.createTable('itens_cardapio', (table) => {
      table.increments('id').primary();
      table.string('nome').notNullable();
      table.string('descricao');
      table.integer('preco').notNullable(); 
      table.integer('restaurante_id').notNullable()
        .references('id').inTable('restaurantes')
        .onDelete('CASCADE');

      table.timestamp('criado_em').defaultTo(knex.fn.now());
    });
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTable('itens_cardapio');
  };