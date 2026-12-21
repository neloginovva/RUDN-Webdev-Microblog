import { pool } from '../db/pool.ts';
import type { Comment, NewComment } from '../types/models.ts';

interface CommentRow {
    id: number;
    post_id: number;
    body: string;
    author_id: number;
    display_name: string;
    created_at: Date;
}
function mapComment(row: CommentRow): Comment {
    return {
        id: row.id, postId: row.post_id, body: row.body,
        author: { id: row.author_id, displayName: row.display_name },
        createdAt: row.created_at.toISOString(),
    };
}
export async function list(postId: number): Promise<Comment[]> {
    const result = await pool.query<CommentRow>(
        `SELECT c.*, u.display_name FROM comments c JOIN users u ON u.id = c.author_id
         WHERE c.post_id::bigint = $1 ORDER BY c.created_at ASC, c.id ASC`, [postId],
    );
    return result.rows.map(mapComment);
}
export async function create(postId: number, data: NewComment): Promise<Comment> {
    const result = await pool.query<CommentRow>(
        `WITH inserted AS (
            INSERT INTO comments (post_id, body, author_id) VALUES ($1, $2, $3) RETURNING *
        ) SELECT c.*, u.display_name FROM inserted c JOIN users u ON u.id = c.author_id`,
        [postId, data.body, data.authorId],
    );
    return mapComment(result.rows[0]);
}
export async function update(id: number, body: string): Promise<Comment | undefined> {
    const result = await pool.query<CommentRow>(
        `WITH updated AS (
            UPDATE comments SET body = $2 WHERE id::bigint = $1 RETURNING *
        ) SELECT c.*, u.display_name FROM updated c JOIN users u ON u.id = c.author_id`,
        [id, body],
    );
    return result.rows[0] && mapComment(result.rows[0]);
}
export async function remove(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM comments WHERE id::bigint = $1', [id]);
    return result.rowCount === 1;
}
