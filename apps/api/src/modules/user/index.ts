import { Elysia } from 'elysia';
import { authPlugin } from '../auth';
import { UserModel } from './model';
import { User } from './service';

export const user = new Elysia({ prefix: '/users' })
  .use(authPlugin)
  .get(
    '/me',
    async ({ user, status }) => {
      if (!user)
        return status(401, { error: 'Unauthorized' });

      const profile = await User.getProfile(user.id);

      if (!profile)
        return status(404, { error: 'User not found' });

      return { user: profile };
    },
    { requireAuth: true },
  )
  .get(
    '/competitors/:wcaId',
    async ({ params, status }) => {
      const competitor = await User.getCompetitorByWcaId(params.wcaId);

      if (!competitor)
        return status(404, { error: 'Competitor not found' });

      return { competitor };
    },
    { params: UserModel.wcaIdParam },
  )
  .patch(
    '/:userId/role',
    async ({ params, body, user, status }) => {
      if (body.role === 'superuser' && user.role !== 'superuser')
        return status(403, { error: 'Only superuser can assign superuser role' });

      const updated = await User.updateRole(params.userId, body.role);
      if (!updated)
        return status(404, { error: 'User not found' });

      return { user: updated };
    },
    {
      requireRole: ['admin', 'superuser'],
      params: UserModel.userIdParam,
      body: UserModel.updateRoleBody,
    },
  );
