class UserController {
    constructor(fastify) {
        this.fastify = fastify;
    }

    async getAllUsers(request, reply) {
        try {
            const result = await this.fastify.pg.query('SELECT * FROM users');
            return {
                success: true,
                total_records: result.rows.length,
                users: result.rows,
                message: 'Users fetched successfully'
            };
        } catch (error) {
            this.fastify.log.error('Database error', error);
            return reply.code(500).send({
                success: false,
                message: 'Failed to fetch users',
                error: error.message
            });
        }
    }

    async getUserById(request, reply) {
        try {
            const { id } = request.params;

            const { rows } = await this.fastify.pg.query(
                'SELECT * FROM users WHERE id = $1',
                [id]
            );

            if (rows.length === 0) {
                return reply.code(404).send({
                    success: false,
                    message: 'User not found'
                });
            }

            return {
                success: true,
                user: rows[0]
            };
        } catch (error) {
            this.fastify.log.error('Database error:', error);
            return reply.code(500).send({
                success: false,
                message: 'Failed to fetch user',
                error: error.message
            });
        }
    }

    async createUser(request, reply) {
        try {
            const { user_name, user_address, user_location,email } = request.body;

            const { rows } = await this.fastify.pg.query(
                'INSERT INTO users(user_name, user_address, user_location,email) VALUES ($1, $2, $3,$4) RETURNING *',
                [user_name, user_address, user_location,email]
            );

            return reply.code(201).send({
                
                success: true,
                message: 'User created successfully',
                users: rows[0]
            });
        } catch (error) {
            this.fastify.log.error('Database error', error);
            return reply.code(500).send({
                success: false,
                message: 'Failed to create user',
                error: error.message
            });
        }
    }

    async updateUsers(request, reply) {
        try {
            const { id } = request.params;
            const { user_name, user_address, user_location,email } = request.body;

            const { rows } = await this.fastify.pg.query(
                'UPDATE users SET user_name = $1, user_address = $2, user_location = $3, email=$4 WHERE id = $5 RETURNING *',
                [user_name, user_address, user_location,email, id]
            );

            if (rows.length === 0) {
                return reply.code(404).send({
                    success: false,
                    message: 'User not found'
                });
            }

            return reply.send({
                success: true,
                message: 'User updated successfully',
                user: rows[0]
            });

        } catch (error) {
            this.fastify.log.error(error);
            return reply.code(500).send({
                success: false,
                message: 'Failed to update user',
                error: error.message
            });
        }
    }

    async deleteUser(request, reply) {
        try {
            const { id } = request.params;

            const { rows } = await this.fastify.pg.query(
                'DELETE FROM users WHERE id = $1 RETURNING *',
                [id]
            );

            if (rows.length === 0) {
                return reply.code(404).send({
                    success: false,
                    message: 'User not found'
                });
            }

            return reply.send({
                success: true,
                message: 'User deleted successfully',
                delete_user: rows[0]
            });

        } catch (error) {
            this.fastify.log.error('Database error:', error);
            return reply.code(500).send({
                success: false,
                message: 'Failed to delete user',
                error: error.message
            });
        }
    }

}

module.exports = UserController;
