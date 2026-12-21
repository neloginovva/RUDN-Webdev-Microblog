import type { RequestHandler } from 'express';
import { ValidationError } from '../types/errors.ts';

type Body = Record<string, unknown>;
type Rule = (value: unknown) => string | number;

function text(field: string, max: number): Rule {
    return (value) => {
        if (typeof value !== 'string') throw new ValidationError(field + ' must be a string');
        const result = value.trim();
        if (result.length < 1 || result.length > max) {
            throw new ValidationError(field + ' has an invalid length');
        }
        return result;
    };
}
function email(value: unknown): string {
    if (typeof value !== 'string' || !/^[^@\s]+@[^@\s]+$/.test(value.trim())) {
        throw new ValidationError('Invalid email');
    }
    return value.trim();
}
function authorId(value: unknown): number {
    if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1) {
        throw new ValidationError('Invalid authorId');
    }
    return value;
}
function validate(rules: Record<string, Rule>, partial = false): RequestHandler {
    return (req, res, next) => {
        const body: unknown = req.body;
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            throw new ValidationError('Expected a JSON object');
        }
        const input = body as Body;
        const cleaned: Body = {};
        for (const [field, rule] of Object.entries(rules)) {
            if (partial && !Object.hasOwn(input, field)) continue;
            cleaned[field] = rule(input[field]);
        }
        if (!Object.keys(cleaned).length) throw new ValidationError('No editable fields provided');
        req.body = cleaned;
        next();
    };
}
const userRules = { email, displayName: text('displayName', 50) };
const postRules = { title: text('title', 100), body: text('body', 5000) };
const commentRules = { body: text('body', 1000) };

export const createUser = validate(userRules);
export const updateUser = validate(userRules, true);
export const createPost = validate({ ...postRules, authorId });
export const updatePost = validate(postRules, true);
export const createComment = validate({ ...commentRules, authorId });
export const updateComment = validate(commentRules);
