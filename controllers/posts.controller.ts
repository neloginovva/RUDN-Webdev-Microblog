import type { RequestHandler } from 'express';
import * as posts from '../services/posts.service.ts';
import type { NewPost, PostChanges, FeedQuery } from '../types/models.ts';
import { ValidationError } from '../types/errors.ts';
import { positiveInteger } from './params.ts';

export const list: RequestHandler = async (req, res) => {
    const { authorId, q, sort, limit, page } = req.query;
    const query: FeedQuery = { sort: 'new', limit: 10, page: 1 };
    if (authorId !== undefined) query.authorId = positiveInteger(authorId, 'authorId');
    if (q !== undefined) {
        if (typeof q !== 'string') throw new ValidationError('Invalid q');
        query.q = q.trim();
    }
    if (sort !== undefined) {
        if (sort !== 'new' && sort !== 'old' && sort !== 'title') throw new ValidationError('Invalid sort');
        query.sort = sort;
    }
    if (limit !== undefined) {
        query.limit = positiveInteger(limit, 'limit');
        if (query.limit > 50) throw new ValidationError('Invalid limit');
    }
    if (page !== undefined) query.page = positiveInteger(page, 'page');
    res.json(await posts.list(query));
};
export const get: RequestHandler = async (req, res) => {
    res.json(await posts.get(positiveInteger(req.params.id, 'id')));
};
export const create: RequestHandler = async (req, res) => {
    res.status(201).json(await posts.create(req.body as NewPost));
};
export const update: RequestHandler = async (req, res) => {
    res.json(await posts.update(positiveInteger(req.params.id, 'id'), req.body as PostChanges));
};
export const remove: RequestHandler = async (req, res) => {
    await posts.remove(positiveInteger(req.params.id, 'id'));
    res.status(204).end();
};
