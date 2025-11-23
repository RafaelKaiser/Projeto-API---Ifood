# Relatório de Uso de IA - Projeto AP2

**Aluno:** Rafael Kaiser  
**Disciplina:** Desenvolvimento Backend  
**Projeto:** API de Pedidos (iFood)


## Como usei a IA no projeto

Durante o desenvolvimento deste trabalho, utilizei o ChatGPT como ferramenta de apoio para entender melhor alguns conceitos que ainda não dominava completamente. Foi basicamente um parceiro de estudos que me ajudou a esclarecer dúvidas pontuais.

## 1. Entendendo Foreign Keys no Knex

Procurei entender melhor, como funcionava as chaves estrangeiras no Knex. Precisava entender a sintaxe de `.references()` e `.inTable()`.

A IA me explicou que foreign keys garantem a integridade dos dados. Por exemplo, quando coloco `table.integer('restaurante_id').references('id').inTable('restaurantes')`, estou dizendo que esse campo deve referenciar um ID válido da tabela restaurantes. Se tentar inserir um ID que não existe, o banco rejeita.

Também aprendi sobre o `.onDelete('CASCADE')`, que faz com que quando eu deletar um restaurante, todos os itens desse restaurante sejam deletados automaticamente. Isso evita dados órfãos no banco.

## 2. Lógica de cálculo seguro de preços

O trabalho destaca, que não devemos confiar no preço que vem do frontend.

Então a IA me mostrou que a ideia é simples: o frontend só envia o ID do item e a quantidade. O backend busca o preço real no banco de dados e calcula o total. Isso evita que alguém manipule o código do navegador e altere os preços.

No meu código, implementei isso fazendo um `SELECT` no banco para cada item do pedido, pegando o preço real, multiplicando pela quantidade e somando tudo. O frontend nunca envia valores monetários, só IDs.

## 3. Uso de transações

Procurei entender melhor, como funcionava as transactions no Knex e quando usar.

As transações garantem que várias operações no banco aconteçam de forma "tudo ou nada". No meu caso, preciso inserir dados em duas tabelas: `pedidos` e `pedido_itens`. Se a segunda inserção falhar por algum motivo, a primeira precisa ser desfeita para não deixar dados inconsistentes.

Usei `const trx = await db.transaction()` no começo, depois `trx.commit()` se tudo der certo ou `trx.rollback()` se algo der errado no bloco `catch`.

## 4. Estrutura de autenticação com JWT

Procurei entender melhor, como proteger rotas com JWT, e como passar o ID do usuário do middleware para a rota.

Entendi que o fluxo seria: usuário faz login → recebe token → envia token no header `Authorization` → middleware valida → salva ID do usuário em `req.usuarioId` → rota usa esse ID.

Implementei isso criando o middleware `authMiddleware.js` que decodifica o token usando `jwt.verify()` e salva os dados do usuário na requisição. Nas rotas privadas, uso esse ID para filtrar dados, como na listagem de pedidos.

## 5. Correção de erros nas migrations

Procurei entender o porque que as migrations não estavam rodando, dava erro de 'tabela não encontrada'.

Aprendi que o Knex precisa que as migrations sejam executadas na ordem certa porque algumas tabelas dependem de outras (foreign keys). O comando `npx knex migrate:latest` roda todas as migrations pendentes na ordem correta.

Também entendi que se eu deletar o banco e rodar as migrations de novo, preciso rodar o seed depois para ter dados de teste.

## 6. Função de exports.up e exports.down

Também busquei esclarecer qual era o propósito exato das funções exports.up e exports.down dentro dos arquivos de migration.

A IA fez uma analogia simples que me ajudou muito: o up funciona como a construção da tabela (o "fazer"), enquanto o down serve como a demolição ou reversão (o "desfazer"). Compreender isso foi ótimo para o projeto, pois me deu segurança para corrigir erros na estrutura do banco de dados. Se eu criasse uma tabela errada, bastava rodar o comando de rollback (que aciona o down) para desfazer a alteração, sem precisar deletar o arquivo do banco manualmente e começar do zero.

## Resumo

Usei a IA como ferramenta de estudo para entender conceitos que ainda não dominava e estudá-los. Todo o código foi escrito por mim, aplicando o que aprendi em sala de aula durante o semestre.