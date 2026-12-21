import type { RequestHandler } from 'express';
import * as comments from '../services/comments.service.ts';
import type { NewComment } from '../types/models.ts';
import { positiveInteger } from './params.ts';

export const list: RequestHandler = async (req, res) => {
    res.json(await comments.list(positiveInteger(req.params.postId, 'postId')));
};
export const create: RequestHandler = async (req, res) => {
    res.status(201).json(await comments.create(positiveInteger(req.params.postId, 'postId'), req.body as NewComment));
};
export const update: RequestHandler = async (req, res) => {
    const { body } = req.body as Pick<NewComment, 'body'>;
    res.json(await comments.update(positiveInteger(req.params.id, 'id'), body));
};
export const remove: RequestHandler = async (req, res) => {
    await comments.remove(positiveInteger(req.params.id, 'id'));
    res.status(204).end();
};
