const UserController = require('../controller/userController');
const { createUserSchema } = require('../schema/user.schema');

module.exports = async function (fastify) {
    const userController = new UserController(fastify);

    fastify.post('/user-post', {
        schema: createUserSchema,
        handler: userController.createUser.bind(userController),
    });

    fastify.get('/user-get', {
        handler: userController.getAllUsers.bind(userController),
    });

     fastify.get('/user-getById/:id', {
        handler: userController.getUserById.bind(userController),
    });

    fastify.put('/user-update/:id', {
        handler: userController.updateUsers.bind(userController),
    });

    fastify.delete('/user-delete/:id', {
        handler: userController.deleteUser.bind(userController)
    });

};