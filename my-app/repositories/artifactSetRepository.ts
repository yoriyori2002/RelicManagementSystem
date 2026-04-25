import { executeSqlAsync } from "@/db/sqlite";
import type { ArtifactSet } from "@/types/artifact";

export async function getAllArtifactSets(): Promise<ArtifactSet[]> {
  const result = await executeSqlAsync(
    `SELECT * FROM artifact_sets ORDER BY setName ASC;`
  );

  const sets: ArtifactSet[] = [];

  for (const row of result.rows) {
    sets.push(row as ArtifactSet);
  }

  return sets;
}