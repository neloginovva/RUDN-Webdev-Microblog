import { pool } from '../db/pool.ts';
import type { Post, NewPost, PostChanges, FeedQuery } from '../types/models.ts';

interface PostRow {
    id: number;
    title: string;
    body: string;
    author_id: number;
    display_name: string;
    comments_count: string;
    created_at: Date;
}
function mapPost(row: PostRow): Post {
    return {
        id: row.id, title: row.title, body: row.body,
        author: { id: row.author_id, displayName: row.display_name },
        commentsCount: Number(row.comments_count), createdAt: row.created_at.toISOString(),
    };
}
const select = `SELECT p.*, u.display_name, COUNT(c.id) AS comments_count
    FROM posts p JOIN users u ON u.id = p.author_id
    LEFT JOIN comments c ON c.post_id = p.id`;
const group = 'GROUP BY p.id, u.display_name';
const orders = { new: 'p.created_at DESC, p.id DESC', old: 'p.created_at ASC, p.id ASC', title: 'p.title ASC, p.id ASC' };

export async function list(query: FeedQuery): Promise<Post[]> {
    const conditions: string[] = [];
    const values: (string | number)[] = [];
    if (query.authorId !== undefined) {
        values.push(query.authorId);
        conditions.push(`p.author_id::bigint = $${values.length}`);
    }
    if (query.q) {
        values.push(query.q);
        conditions.push(`strpos(lower(p.title), lower($${values.length})) > 0`);
    }
    const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
    values.push(query.limit, Math.min((query.page - 1) * query.limit, Number.MAX_SAFE_INTEGER));
    const result = await pool.query<PostRow>(
        `${select} ${where} ${group} ORDER BY ${orders[query.sort]} LIMIT $${values.length - 1} OFFSET $${values.length}`,
        values,
    );
    return result.rows.map(mapPost);
}
export async function find(id: number): Promise<Post | undefined> {
    const result = await pool.query<PostRow>(`${select} WHERE p.id::bigint = $1 ${group}`, [id]);
    return result.rows[0] && mapPost(result.rows[0]);
}
export async function create(data: NewPost): Promise<Post> {
    const result = await pool.query<PostRow>(
        `WITH inserted AS (
            INSERT INTO posts (title, body, author_id) VALUES ($1, $2, $3) RETURNING *
        ) SELECT p.*, u.display_name, 0 AS comments_count FROM inserted p JOIN users u ON u.id = p.author_id`,
        [data.title, data.body, data.authorId],
    );
    return mapPost(result.rows[0]);
}
export async function update(id: number, data: PostChanges): Promise<Post | undefined> {
    const result = await pool.query<PostRow>(
        `WITH updated AS (
            UPDATE posts SET title = COALESCE($2, title), body = COALESCE($3, body) WHERE id::bigint = $1 RETURNING *
        ) SELECT p.*, u.display_name, (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
          FROM updated p JOIN users u ON u.id = p.author_id`,
        [id, data.title, data.body],
    );
    return result.rows[0] && mapPost(result.rows[0]);
}
export async function remove(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM posts WHERE id::bigint = $1', [id]);
    return result.rowCount === 1;
}
