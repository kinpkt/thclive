import { Elysia } from 'elysia';
import { CompetitorModel } from './model';
import { Competitor } from './service';

export const competitor = new Elysia({ prefix: '/competitors' })
  .get(
    '/',
    async ({ query }) => {
      const competitors = await Competitor.search(query);
      return { competitors };
    },
    { query: CompetitorModel.searchQuery },
  )
  .get(
    '/wca/:wcaId',
    async ({ params, status }) => {
      const found = await Competitor.getByWcaId(params.wcaId);
      if (!found) return status(404, { error: 'Competitor not found' });
      return { competitor: found };
    },
    { params: CompetitorModel.wcaIdParam },
  )
  .get(
    '/:competitorId',
    async ({ params, status }) => {
      const found = await Competitor.getById(params.competitorId);
      if (!found) return status(404, { error: 'Competitor not found' });
      return { competitor: found };
    },
    { params: CompetitorModel.competitorIdParam },
  );
