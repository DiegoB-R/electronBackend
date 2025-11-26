 

import { UserModel } from '../user.model.js' 
import { PostModel } from '../post.model.js';
import {validateToken,generateJwtToken} from '../middleware/jsonWebtoken.middleware.js';

export class UserRoute { 

 

    constructor(app){ 

        this.app = app; 

    }; 

 

    initUserRoutes() { 

        this.app.post('/login', async (request, response) => {

            console.log('login users');

            const { nombre, correo, password } = request.body;

            try {

                const user = await UserModel.findOne({
                    attributes: ['id', 'nombre', 'correo'],
                    include: [{ model: PostModel }],
                     where: { nombre:nombre, correo:correo, password:password } });

                if (user) {
                    const token = generateJwtToken(user);
                    response.status(200).json({ ok: true, data: token });

                } else {

            
                    response.status(404).json({ error: 'user not found' });
                    
                }

            } catch (error) {

                console.error('Error fetching user info:', error);

                response.status(500).json({ error: 'Internal Server Error' });

            }

        });


 

        this.app.get('/get-users', validateToken, async function (_request, response) {

                console.log('get users');

                try {

                    const users = await UserModel.findAll();

                    response.json(users);

                } catch (error) {

                    console.error('Error fetching users:', error);

                    response.status(500).json({ error: 'Internal Server Error' });

                }
        }); 

 

        this.app.get('/get-user/:id', async (request, response) => { 

            console.log('get users by id'); 

            const usersId = request.params.id; 

            try { 

                const user = await UserModel.findOne(
                     {
                    include: [{ model: PostModel }],
                    where: { id: usersId }
                });

                if (user) { 

                    response.json(user); 

                } else { 

                    response.status(404).json({ error: 'User not found' }); 

                } 

            } catch (error) { 

                console.error('Error fetching user:', error); 

                response.status(500).json({ error: 'Internal Server Error' }); 

            } 

        }); 

 

        this.app.post('/create-users', async (request, response) => { 

            console.log('create users', request.body); 

            const { nombre, apellido, password, correo } = request.body; 

            console.log('Data from server:', nombre, apellido, correo, password); 

            console.log('Data from server:', nombre, apellido, correo, password); 

            try { 

                const newUser = await UserModel.create({ nombre, apellido, correo, password }); 

                response.status(201).json(newUser); 

            } catch (error) { 

                console.error('Error creating users:', error); 

                response.status(500).json({ error: 'Internal Server Error' }); 

            } 

        }); 

 

        this.app.put('/update-users/:id', async (request, response) => { 

            console.log('update users'); 

            const userId = request.params.id; 

            const { nombre, apellido, correo, password, status } = request.body; 

            try { 

                const user = await UserModel.findByPk(userId); 

                if (user) { 

                    user.nombre = nombre; 

                    user.apellido = apellido; 

                    user.correo = correo; 

                    user.password = password; 

                    user.status = status; 

                    await user.save(); 

                    response.json(user); 

                } else { 

                    response.status(404).json({ error: 'Users not found' }); 

                } 

            } catch (error) { 

                console.error('Error updating users:', error); 

                response.status(500).json({ error: 'Internal Server Error' }); 

            } 

        }); 


    };



}
