export interface User {
    id: number;
    email: string;
    displayName: string;
    createdAt: string;
}
export type Author = Pick<User, 'id' | 'displayName'>;
export interface Post {
    id: number;
    title: string;
    body: string;
    author: Author;
    commentsCount: number;
    createdAt: string;
}
export interface Comment {
    id: number;
    postId: number;
    body: string;
    author: Author;
    createdAt: string;
}
export type NewUser = Pick<User, 'email' | 'displayName'>;
export type UserChanges = Partial<NewUser>;
export type NewPost = Pick<Post, 'title' | 'body'> & { authorId: number };
export type PostChanges = Partial<Pick<Post, 'title' | 'body'>>;
export type NewComment = { body: string; authorId: number };
export interface FeedQuery {
    authorId?: number;
    q?: string;
    sort: 'new' | 'old' | 'title';
    limit: number;
    page: number;
}
