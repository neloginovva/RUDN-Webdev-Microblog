import type { ErrorRequestHandler, RequestHandler } from 'express';
import { ConflictError, NotFoundError, ValidationError } from '../types/errors.ts';

export const notFound: RequestHandler = (req, res) => {
    res.status(404).json({ error: 'Route not found' });
};
export const handleError: ErrorRequestHandler = (error: unknown, req, res, next) => {
    if (res.headersSent) {
        next(error);
        return;
    }
    if (error instanceof ValidationError || error instanceof SyntaxError) {
        res.status(400).json({ error: error.message });
    } else if (error instanceof NotFoundError) {
        res.status(404).json({ error: error.message });
    } else if (error instanceof ConflictError) {
        res.status(409).json({ error: error.message });
    } else if (typeof error === 'object' && error !== null && 'status' in error &&
        typeof error.status === 'number' && error.status >= 400 && error.status < 500) {
        res.status(error.status).json({ error: 'Invalid request' });
    } else {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
