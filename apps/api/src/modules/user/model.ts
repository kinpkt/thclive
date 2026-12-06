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
  wcaIdParam: t.Object({
    wcaId: t.String({ minLength: 10, maxLength: 10 }),
  }),
  updateRoleBody: t.Object({
    role: UserRoleSchema,
  }),
};
