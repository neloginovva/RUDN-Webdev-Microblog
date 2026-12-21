import express from 'express';
import { usersRouter } from './routes/users.routes.ts';
import { postsRouter } from './routes/posts.routes.ts';
import { commentsRouter } from './routes/comments.routes.ts';
import { notFound, handleError } from './middleware/errors.ts';

const app = express();
app.use(express.json());
app.use('/users', usersRouter);
app.use('/posts', postsRouter);
app.use(commentsRouter);
app.use(notFound);
app.use(handleError);

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`Server listening on port ${port}`));
