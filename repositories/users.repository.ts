import { pool } from '../db/pool.ts';
import type { User, NewUser, UserChanges } from '../types/models.ts';

interface UserRow {
    id: number;
    email: string;
    display_name: string;
    created_at: Date;
}
function mapUser(row: UserRow): User {
    return { id: row.id, email: row.email, displayName: row.display_name, createdAt: row.created_at.toISOString() };
}
export async function list(): Promise<User[]> {
    const result = await pool.query<UserRow>('SELECT * FROM users ORDER BY id');
    return result.rows.map(mapUser);
}
export async function find(id: number): Promise<User | undefined> {
    const result = await pool.query<UserRow>('SELECT * FROM users WHERE id::bigint = $1', [id]);
    return result.rows[0] && mapUser(result.rows[0]);
}
export async function create(data: NewUser): Promise<User> {
    const result = await pool.query<UserRow>(
        'INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING *',
        [data.email, data.displayName],
    );
    return mapUser(result.rows[0]);
}
export async function update(id: number, data: UserChanges): Promise<User | undefined> {
    const result = await pool.query<UserRow>(
        'UPDATE users SET email = COALESCE($2, email), display_name = COALESCE($3, display_name) WHERE id::bigint = $1 RETURNING *',
        [id, data.email, data.displayName],
    );
    return result.rows[0] && mapUser(result.rows[0]);
}
export async function remove(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM users WHERE id::bigint = $1', [id]);
    return result.rowCount === 1;
}
