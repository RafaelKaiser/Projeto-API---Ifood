// Tabela de Pedidos
exports.up = function(knex) {
    return knex.schema.createTable('pedidos', (table) => {
      table.increments('id').primary();

      table.integer('usuario_id').notNullable()
        .references('id').inTable('usuarios')
        .onDelete('CASCADE');

      table.integer('restaurante_id').notNullable()
        .references('id').inTable('restaurantes')
        .onDelete('CASCADE');
        
      table.integer('valor_total').notNullable(); // Valor em centavos
      table.string('status').defaultTo('Pendente');
      table.timestamp('data_criacao').defaultTo(knex.fn.now());
    });
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTable('pedidos');
  };