// Este arquivo garante que todos os Models sejam carregados
// e evita problemas de require relativos.

module.exports = {
    User: require('./User'),
    Product: require('./Product'),
    Category: require('./Category'),
    Order: require('./Order')
};