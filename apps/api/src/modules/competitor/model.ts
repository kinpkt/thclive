import { t, type Static } from 'elysia';

export const CompetitorModel = {
  competitorIdParam: t.Object({
    competitorId: t.String({ format: 'uuid' }),
  }),
  wcaIdParam: t.Object({
    wcaId: t.String({
      minLength: 10,
      maxLength: 10,
      pattern: '^[0-9]{4}[A-Za-z]{4}[0-9]{2}$',
    }),
  }),
  searchQuery: t.Object({
    name: t.Optional(t.String({ minLength: 1 })),
    region: t.Optional(t.String({ minLength: 2, maxLength: 2 })),
  }),
  competitorResponse: t.Object({
    competitorId: t.String({ format: 'uuid' }),
    userId: t.Integer(),
    wcaId: t.Nullable(t.String()),
    name: t.String(),
    region: t.String({ minLength: 2, maxLength: 2 }),
  }),
};

export type CompetitorProfile = Static<typeof CompetitorModel.competitorResponse>;
