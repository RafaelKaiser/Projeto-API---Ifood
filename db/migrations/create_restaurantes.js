// Tabela de Restaurantes
exports.up = function(knex) {
    return knex.schema.createTable('restaurantes', (table) => {
      table.increments('id').primary();
      table.string('nome').notNullable();
      table.string('tipo_cozinha').notNullable();
      table.timestamp('criado_em').defaultTo(knex.fn.now());
    });
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTable('restaurantes');
  };