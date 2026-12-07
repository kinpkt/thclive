import { sql } from '../../utils/db';
import type { CompetitorProfile } from './model';

export abstract class Competitor {
  static async search(query: {
    name?: string;
    region?: string;
  }): Promise<CompetitorProfile[]> {
    const namePattern = query.name ? `%${query.name}%` : null;
    const region = query.region ? query.region.toUpperCase() : null;

    return sql<CompetitorProfile[]>`
      SELECT
        competitor_id AS "competitorId",
        user_id AS "userId",
        wca_id AS "wcaId",
        name,
        region
      FROM competitors
      WHERE (${namePattern}::text IS NULL OR name ILIKE ${namePattern})
        AND (${region}::varchar IS NULL OR region = ${region})
      ORDER BY name ASC
      LIMIT 50
    `;
  }

  static async getById(competitorId: string): Promise<CompetitorProfile | null> {
    const [row] = await sql<CompetitorProfile[]>`
      SELECT
        competitor_id AS "competitorId",
        user_id AS "userId",
        wca_id AS "wcaId",
        name,
        region
      FROM competitors
      WHERE competitor_id = ${competitorId}
    `;
    return row ?? null;
  }

  static async getByWcaId(wcaId: string): Promise<CompetitorProfile | null> {
    const [row] = await sql<CompetitorProfile[]>`
      SELECT
        competitor_id AS "competitorId",
        user_id AS "userId",
        wca_id AS "wcaId",
        name,
        region
      FROM competitors
      WHERE wca_id = ${wcaId.toUpperCase()}
    `;
    return row ?? null;
  }

  static async getByUserId(userId: number): Promise<CompetitorProfile | null> {
    const [row] = await sql<CompetitorProfile[]>`
      SELECT
        competitor_id AS "competitorId",
        user_id AS "userId",
        wca_id AS "wcaId",
        name,
        region
      FROM competitors
      WHERE user_id = ${userId}
    `;
    return row ?? null;
  }
}
