const User_Model = require('../Models/User_Model');

class User_Controller {

    async store(req, res) { // Criar um novo usuário
        const { name, email, age } = req.body;
        const userAlreadyExixts = await User_Model.findOne({ name, email, age });
        if (userAlreadyExixts) {
            return res.status(400).json({ error: 'Usuário já existe' });
        }
        if (!name || !email || !age) {
            return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
        }
        try {
            const createdUser = await User_Model.create(req.body);
            return res.status(201).json(createdUser);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao criar usuário' });
        }
    }

    async index(req, res) { // Listar todos os usuários
        const users = await User_Model.find();
        return res.status(200).json(users);

    }
    async show(req, res) { // Listar um usuário específico Id
        try {
            const { id } = req.params;
            const users = await User_Model.findById(id);
            if (!users) {
                return res.status(404).json({ error: 'Usuário não encontrado' });
            }
            return res.status(200).json(users);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao listar usuário' });
        }
    }

    async update(req, res) { // Atualizar um usuário específico

        const userUpdatedExists = await User_Model.findOne(req.body);
        if (userUpdatedExists) {
            return res.status(400).json({ error: 'Usuário já existe' });
        }
        try {
            const { id } = req.params;
            await User_Model.findByIdAndUpdate(id, req.body);
            return res.status(200).json({ message: 'Usuário atualizado com sucesso' });
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao atualizar usuário' });
        }
    }
    async destroy(req, res) { // Deletar um usuário específico
        try {
            const { id } = req.params;
            const UserDeleted = await User_Model.findByIdAndDelete(id);

            return res.status(200).json({ message: 'Usuário deletado com sucesso' });

            if (!UserDeleted) {
                return res.status(404).json({ error: 'Usuário não encontrado' });
            }

        } catch (error) {
            return res.status(500).json({ error: 'Erro ao deletar usuário' });
        }
    }
}
module.exports = new User_Controller();