import * as users from '../repositories/users.repository.ts';
import { ConflictError, NotFoundError } from '../types/errors.ts';
import type { NewUser, UserChanges } from '../types/models.ts';

export const list = users.list;
export async function get(id: number) {
    const user = await users.find(id);
    if (!user) throw new NotFoundError('User not found');
    return user;
}
function handleEmailError(error: unknown): never {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
        throw new ConflictError('Email already in use');
    }
    throw error;
}
export async function create(data: NewUser) {
    try {
        return await users.create(data);
    } catch (error) {
        handleEmailError(error);
    }
}
export async function update(id: number, data: UserChanges) {
    try {
        const user = await users.update(id, data);
        if (!user) throw new NotFoundError('User not found');
        return user;
    } catch (error) {
        handleEmailError(error);
    }
}
export async function remove(id: number) {
    if (!await users.remove(id)) throw new NotFoundError('User not found');
}
