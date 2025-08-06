const usersSchemas = {
    createUserSchema: {
        body: {
            type: 'object',
            required: ['user_name', 'user_address', 'user_location','email'],
                properties: {
                    id: { type: 'integer', minLength: 1, maxLength: 100,},
                    user_name: { type: 'string', minLength: 1, maxLength: 100, description: 'user name' },
                    user_address: { type: 'string', minLength: 1, maxLength: 100, description: 'user address' },
                    user_location: { type: 'string', minLength: 1, maxLength: 200, description: 'user location' },
                    email: { type: 'string', minLength: 1, maxLength: 200, description: 'email' },
                }
            }
    },

    updateUserSchema: {
        body: {
            type: 'object',
            required: ['user_name', 'user_address', 'user_location'],
            properties: {
                id: { type: 'integer', minLength: 1, maxLength: 100,},
                user_name: { type: 'string', minLength: 1, maxLength: 100 },
                user_address: { type: 'string', minLength: 1, maxLength: 100 },
                user_location: { type: 'string', minLength: 1, maxLength: 200 },
                email: { type: 'string', minLength: 1, maxLength: 200 }
            }
        }
    }
};

module.exports = usersSchemas;
