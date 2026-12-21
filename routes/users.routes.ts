import { Router } from 'express';
import * as controller from '../controllers/users.controller.ts';
import { validateId } from '../controllers/params.ts';
import * as validation from '../middleware/validate.ts';

export const usersRouter = Router();
usersRouter.get('/', controller.list);
usersRouter.get('/:id', controller.get);
usersRouter.post('/', validation.createUser, controller.create);
usersRouter.patch('/:id', validateId('id'), validation.updateUser, controller.update);
usersRouter.delete('/:id', controller.remove);
