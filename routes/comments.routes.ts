import { Router } from 'express';
import * as controller from '../controllers/comments.controller.ts';
import { validateId } from '../controllers/params.ts';
import * as validation from '../middleware/validate.ts';

export const commentsRouter = Router();
commentsRouter.get('/posts/:postId/comments', controller.list);
commentsRouter.post('/posts/:postId/comments', validateId('postId'), validation.createComment, controller.create);
commentsRouter.patch('/comments/:id', validateId('id'), validation.updateComment, controller.update);
commentsRouter.delete('/comments/:id', controller.remove);
