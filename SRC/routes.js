const { Router } = require('express');
const routes = Router();
const User_Controller = require('./Controllers/User_Controllers');


routes.post('/users', User_Controller.store); // Rota para criar um novo usuário
routes.get('/users', User_Controller.index); // Rota para listar todos os usuários
routes.get('/users/:id', User_Controller.show); // Rota para visualizar um usuário específico
routes.put('/users/:id', User_Controller.update); // Rota para atualizar um usuário específico
routes.delete('/users/:id', User_Controller.destroy); // Rota para deletar um usuário específico

routes.get('/', (req, res) => { // Rota de teste para verificar se a API está funcionando
    return res.status(200).json({ message: 'Bem-vindo à API de cadastro!' });
});

module.exports = routes;