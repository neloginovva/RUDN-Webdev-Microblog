import type { RequestHandler } from 'express';
import { ValidationError } from '../types/errors.ts';

export function positiveInteger(value: unknown, name: string): number {
    if (typeof value !== 'string' || !/^\d+$/.test(value)) {
        throw new ValidationError('Invalid ' + name);
    }
    const number = Number(value);
    if (!Number.isSafeInteger(number) || number < 1) throw new ValidationError('Invalid ' + name);
    return number;
}
export function validateId(name: 'id' | 'postId'): RequestHandler {
    return (req, res, next) => {
        positiveInteger(req.params[name], name);
        next();
    };
}
