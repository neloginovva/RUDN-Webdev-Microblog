import { Router } from 'express';
import * as controller from '../controllers/posts.controller.ts';
import { validateId } from '../controllers/params.ts';
import * as validation from '../middleware/validate.ts';

export const postsRouter = Router();
postsRouter.get('/', controller.list);
postsRouter.get('/:id', controller.get);
postsRouter.post('/', validation.createPost, controller.create);
postsRouter.patch('/:id', validateId('id'), validation.updatePost, controller.update);
postsRouter.delete('/:id', controller.remove);
