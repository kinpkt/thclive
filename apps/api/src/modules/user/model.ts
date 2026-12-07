import { t } from 'elysia';

export const UserRoleSchema = t.Union([
  t.Literal('user'),
  t.Literal('admin'),
  t.Literal('delegate'),
  t.Literal('superuser'),
]);

export const UserModel = {
  userIdParam: t.Object({
    userId: t.Numeric(),
  }),
  updateRoleBody: t.Object({
    role: UserRoleSchema,
  }),
};
