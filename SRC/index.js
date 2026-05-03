
require('dotenv').config()
const app = require('./app');
const Loaders = require('./Loaders/Index');


Loaders.start().then(() => {
    console.log('Carregadores iniciados com sucesso!');
}).catch((err) => {
    console.error('Erro ao iniciar os carregadores:', err);
    process.exit(1);
});

if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI não definida no ambiente')
}

if (!process.env.PORT) {
    throw new Error('PORT não definida no ambiente')
}

app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`);
});
