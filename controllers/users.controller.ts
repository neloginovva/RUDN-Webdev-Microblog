import type { RequestHandler } from 'express';
import * as users from '../services/users.service.ts';
import type { NewUser, UserChanges } from '../types/models.ts';
import { positiveInteger } from './params.ts';

export const list: RequestHandler = async (req, res) => {
    res.json(await users.list());
};
export const get: RequestHandler = async (req, res) => {
    res.json(await users.get(positiveInteger(req.params.id, 'id')));
};
export const create: RequestHandler = async (req, res) => {
    res.status(201).json(await users.create(req.body as NewUser));
};
export const update: RequestHandler = async (req, res) => {
    res.json(await users.update(positiveInteger(req.params.id, 'id'), req.body as UserChanges));
};
export const remove: RequestHandler = async (req, res) => {
    await users.remove(positiveInteger(req.params.id, 'id'));
    res.status(204).end();
};
