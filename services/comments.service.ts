import * as comments from '../repositories/comments.repository.ts';
import * as posts from '../repositories/posts.repository.ts';
import * as users from '../repositories/users.repository.ts';
import { NotFoundError, ValidationError } from '../types/errors.ts';
import type { NewComment } from '../types/models.ts';

export async function list(postId: number) {
    if (!await posts.find(postId)) throw new NotFoundError('Post not found');
    return comments.list(postId);
}
export async function create(postId: number, data: NewComment) {
    if (!await posts.find(postId)) throw new NotFoundError('Post not found');
    if (!await users.find(data.authorId)) throw new ValidationError('Author not found');
    try {
        return await comments.create(postId, data);
    } catch (error) {
        if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23503') {
            if (!await posts.find(postId)) throw new NotFoundError('Post not found');
            throw new ValidationError('Author not found');
        }
        throw error;
    }
}
export async function update(id: number, body: string) {
    const comment = await comments.update(id, body);
    if (!comment) throw new NotFoundError('Comment not found');
    return comment;
}
export async function remove(id: number) {
    if (!await comments.remove(id)) throw new NotFoundError('Comment not found');
}
