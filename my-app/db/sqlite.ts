import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("mygenshin.db");

export interface QueryResult<T> {
  rows: T[];
}

/**
 * 🔥 非同期SQL実行（推奨）
 * expo-sqliteの安定APIに統一
 */
export async function executeSqlAsync<T = any>(
  sql: string,
  params: (string | number | boolean)[] = []
): Promise<QueryResult<T>> {
  try {
    const result = await db.getAllAsync<T>(sql, params);
    return { rows: result };
  } catch (error) {
    console.error("SQL execution error:", error);
    throw error;
  }
}

/**
 * ⚠️ 同期版は基本非推奨（expo-sqliteはsync弱い）
 * どうしても必要なら簡易ラッパーにする
 */
export function executeSqlSync<T = any>(
  sql: string,
  params: (string | number | boolean)[] = []
): QueryResult<T> {
  try {
    // expo-sqliteは同期APIが限定的なのでrunSyncベースにする
    const result = db.getAllSync<T>(sql, params);
    return { rows: result };
  } catch (error) {
    console.error("SQL sync execution error:", error);
    throw error;
  }
}