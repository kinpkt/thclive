import { sql } from '../../utils/db';
import type { AuthUser} from '../auth';

export interface UserProfile extends AuthUser {
  competitorId: string;
}

export interface CompetitorProfile {
  competitorId: string;
  userId: number;
  wcaId: string | null;
  name: string;
  region: string;
}

export abstract class User {
  static async getProfile(userId: number): Promise<UserProfile | null> {
    const [row] = await sql<UserProfile[]>`
      SELECT
        u.user_id AS id,
        u.role,
        c.competitor_id AS "competitorId",
        c.wca_id AS "wcaId",
        c.name,
        c.region
      FROM users u
      JOIN competitors c ON c.user_id = u.user_id
      WHERE u.user_id = ${userId}
    `;

    return row ?? null;
  }

  static async getCompetitorByWcaId(wcaId: string): Promise<CompetitorProfile | null> {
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

  static async updateRole(
    userId: number,
    role: AuthUser['role'],
  ): Promise<{ id: number; role: AuthUser['role'] } | null> {
    const [updated] = await sql<{ id: number; role: AuthUser['role'] }[]>`
      UPDATE users
      SET role = ${role}
      WHERE user_id = ${userId}
      RETURNING user_id AS id, role
    `;

    return updated ?? null;
  }
}
