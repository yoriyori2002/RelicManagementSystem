import { executeSqlAsync } from "@/db/sqlite";
import type { CharacterProfile } from "@/types/character";

function safeJsonParse<T>(value: string | null): T {
  if (!value) return {} as T;
  try {
    return JSON.parse(value) as T;
  } catch (e) {
    const trimmed = value.trim();
    // DBに「ATK%」のように単一キー文字列が入っているケースを救済
    if (trimmed && !trimmed.startsWith("{") && !trimmed.startsWith("[")) {
      return ({ [trimmed]: 1 } as unknown) as T;
    }
    console.warn("JSON parse failed:", value);
    return {} as T;
  }
}

export async function getAllCharacters(): Promise<CharacterProfile[]> {
  const result = await executeSqlAsync(
    `SELECT c.*, e.name as element FROM characters c LEFT JOIN elements e ON c.elementId = e.id ORDER BY c.id ASC;`
  );

  const characters: CharacterProfile[] = [];

  for (let i = 0; i < result.rows.length; i++) {
    const row = result.rows[i];

    characters.push({
      ...row,
      preferredWeights: safeJsonParse<Record<string, number>>(
        row.preferredWeights
      ),
    });
  }

  return characters;
}

export async function getCharacterById(
  id: number
): Promise<CharacterProfile | null> {
  const result = await executeSqlAsync(
    `SELECT c.*, e.name as element FROM characters c LEFT JOIN elements e ON c.elementId = e.id WHERE c.id = ? LIMIT 1;`,
    [id]
  );

  if (result.rows.length === 0) return null;

  const character = result.rows[0];

  return {
    ...character,
    preferredWeights: safeJsonParse<Record<string, number>>(
      character.preferredWeights
    ),
  };
}