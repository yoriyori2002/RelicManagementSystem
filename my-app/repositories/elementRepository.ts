import { executeSqlAsync } from "@/db/sqlite";
import type { ElementDefinition } from "@/types/character";

export async function getAllElements(): Promise<ElementDefinition[]> {
  const result = await executeSqlAsync<ElementDefinition>(
    `SELECT * FROM elements ORDER BY id ASC;`
  );

  return result.rows;
}