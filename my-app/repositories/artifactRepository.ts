import { executeSqlAsync } from "@/db/sqlite";
import type { Artifact, ArtifactSubStat } from "@/types/artifact";

export async function getAllArtifacts(): Promise<Artifact[]> {
  const artifactResult = await executeSqlAsync(
    `SELECT * FROM artifacts ORDER BY rarity DESC, level DESC;`
  );

  const artifacts: Omit<Artifact, "subStats">[] = [];

  for (const row of artifactResult.rows) {
    artifacts.push(row as Omit<Artifact, "subStats">);
  }

  const substatResult = await executeSqlAsync(
    `SELECT * FROM artifact_substats;`
  );

  const substats: ArtifactSubStat[] = [];

  for (const row of substatResult.rows) {
    substats.push(row as ArtifactSubStat);
  }

  // index化（高速化）
  const subMap = new Map<number, ArtifactSubStat[]>();

  for (const sub of substats) {
    if (!subMap.has(sub.artifactId)) {
      subMap.set(sub.artifactId, []);
    }
    subMap.get(sub.artifactId)!.push(sub);
  }

  return artifacts.map((artifact) => ({
    ...artifact,
    subStats: subMap.get(artifact.id) ?? [],
  }));
}

export async function getArtifactsByCharacterId(
  characterId: number
): Promise<Artifact[]> {
  const result = await executeSqlAsync(
    `SELECT * FROM artifacts WHERE characterId = ? ORDER BY rarity DESC, level DESC;`,
    [characterId]
  );

  const artifacts: Omit<Artifact, "subStats">[] = [];

  for (const row of result.rows) {
    artifacts.push(row as Omit<Artifact, "subStats">);
  }

  const artifactIds = artifacts.map((a) => a.id);

  if (artifactIds.length === 0) return [];

  const substatResult = await executeSqlAsync(
    `SELECT * FROM artifact_substats WHERE artifactId IN (${artifactIds.join(",")});`
  );

  const substats: ArtifactSubStat[] = [];

  for (const row of substatResult.rows) {
    substats.push(row as ArtifactSubStat);
  }

  const subMap = new Map<number, ArtifactSubStat[]>();

  for (const sub of substats) {
    if (!subMap.has(sub.artifactId)) {
      subMap.set(sub.artifactId, []);
    }
    subMap.get(sub.artifactId)!.push(sub);
  }

  return artifacts.map((artifact) => ({
    ...artifact,
    subStats: subMap.get(artifact.id) ?? [],
  }));
}
