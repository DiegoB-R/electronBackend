 

import { PostModel } from '../post.model.js'; 
 

export class PostRoute {

 

    constructor(app){ 

        this.app = app; 

    }; 

 

    initPostRoutes() { 

 

        this.app.get('/get-posts', async function (_request, response) {

                console.log('get posts');

                try {

                    const posts = await PostModel.findAll();

                    response.json(posts);

                } catch (error) {

                    console.error('Error fetching posts:', error);

                    response.status(500).json({ error: 'Internal Server Error' });

                }

            }); 

 

        this.app.get('/get-post/:id', async (request, response) => {

            console.log('get posts by id');

            const postId = request.params.id;

            try { 

                const post = await PostModel.findByPk(postId);

                if (post) {

                    response.json(post);

                } else { 

                    response.status(404).json({ error: 'Post not found' });

                } 

            } catch (error) { 

                console.error('Error fetching post:', error);

                response.status(500).json({ error: 'Internal Server Error' }); 

            } 

        }); 

 

        this.app.post('/create-posts', async (request, response) => {

            console.log('create posts', request.body);

            const { user_id, comment } = request.body;

            console.log('Data from server:', user_id, comment);

            console.log('Data from server:', user_id, comment);

            try { 

                const newPost = await PostModel.create({ user_id, comment });

                response.status(201).json(newPost);

            } catch (error) { 

                console.error('Error creating posts:', error);

                response.status(500).json({ error: 'Internal Server Error' }); 

            } 

        }); 

 

        this.app.put('/update-posts/:id', async (request, response) => {

            console.log('update posts');

            const postId = request.params.id;

            const { user_id, comment } = request.body;

            try { 

                const post = await PostModel.findByPk(postId);

                if (post) {

                    post.user_id = user_id;

                    post.comment = comment;

                    post.user_id = user_id;

                    await post.save();

                    response.json(post);

                } else { 

                    response.status(404).json({ error: 'Posts not found' });

                } 

            } catch (error) { 

                console.error('Error updating posts:', error); 

                response.status(500).json({ error: 'Internal Server Error' }); 

            } 

        }); 

    }  

} 
