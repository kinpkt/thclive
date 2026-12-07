import { Elysia } from 'elysia';
import { auth } from './modules/auth';
import { competitor } from './modules/competitor';
import { user } from './modules/user';

const app = new Elysia()
  .use(auth)
  .use(user)
  .use(competitor)
  .get('/', () => ({ ok: true, message: 'Hello from Elysia' }))
  .get('/health', () => ({ message: 'Health checked!' }))


if (!process.env.VERCEL) {
  app.listen(2009);
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
}

export default app;
