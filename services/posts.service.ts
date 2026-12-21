import * as posts from '../repositories/posts.repository.ts';
import * as users from '../repositories/users.repository.ts';
import { NotFoundError, ValidationError } from '../types/errors.ts';
import type { NewPost, PostChanges } from '../types/models.ts';

export const list = posts.list;
export async function get(id: number) {
    const post = await posts.find(id);
    if (!post) throw new NotFoundError('Post not found');
    return post;
}
export async function create(data: NewPost) {
    if (!await users.find(data.authorId)) throw new ValidationError('Author not found');
    try {
        return await posts.create(data);
    } catch (error) {
        if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23503') {
            throw new ValidationError('Author not found');
        }
        throw error;
    }
}
export async function update(id: number, data: PostChanges) {
    const post = await posts.update(id, data);
    if (!post) throw new NotFoundError('Post not found');
    return post;
}
export async function remove(id: number) {
    if (!await posts.remove(id)) throw new NotFoundError('Post not found');
}
