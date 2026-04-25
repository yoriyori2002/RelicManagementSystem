import { executeSqlAsync, executeSqlSync } from "@/db/sqlite";

const now = () => new Date().toISOString();

export async function initDatabase() {
  executeSqlSync("PRAGMA foreign_keys = ON;");

  executeSqlSync(`
    CREATE TABLE IF NOT EXISTS elements (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT,
      color TEXT
    );
  `);

  executeSqlSync(`
    CREATE TABLE IF NOT EXISTS characters (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      elementId INTEGER,
      role TEXT,
      preferredWeights TEXT,
      portraitUri TEXT,
      createdAt TEXT,
      updatedAt TEXT,
      FOREIGN KEY(elementId) REFERENCES elements(id)
    );
  `);

  // 既存DB向けの軽量マイグレーション（列追加）
  try {
    executeSqlSync(`ALTER TABLE characters ADD COLUMN portraitUri TEXT;`);
  } catch {
    // ignore (already exists)
  }

  executeSqlSync(`
    CREATE TABLE IF NOT EXISTS artifact_sets (
      id INTEGER PRIMARY KEY,
      setName TEXT NOT NULL,
      piece2 TEXT,
      piece4 TEXT,
      setBonus TEXT,
      createdAt TEXT
    );
  `);

  executeSqlSync(`
    CREATE TABLE IF NOT EXISTS artifacts (
      id INTEGER PRIMARY KEY,
      uuid TEXT UNIQUE,
      name TEXT NOT NULL,
      part TEXT NOT NULL,
      mainStat TEXT NOT NULL,
      level INTEGER NOT NULL,
      rarity INTEGER NOT NULL,
      setId INTEGER NOT NULL,
      setName TEXT NOT NULL,
      characterId INTEGER,
      element TEXT NOT NULL,
      createdAt TEXT,
      updatedAt TEXT,
      syncStatus TEXT,
      FOREIGN KEY(setId) REFERENCES artifact_sets(id),
      FOREIGN KEY(characterId) REFERENCES characters(id)
    );
  `);

  executeSqlSync(`
    CREATE TABLE IF NOT EXISTS artifact_substats (
      id INTEGER PRIMARY KEY,
      artifactId INTEGER NOT NULL,
      statKey TEXT NOT NULL,
      value REAL NOT NULL,
      FOREIGN KEY(artifactId) REFERENCES artifacts(id)
    );
  `);

  executeSqlSync(`
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);

  const SEED_VERSION = "v2";

  const seedCheck = await executeSqlAsync(`SELECT value FROM meta WHERE key = 'seeded' LIMIT 1;`);
  const currentVersion = seedCheck.rows[0]?.value ?? null;
  if (currentVersion === SEED_VERSION) return;

  await executeSqlSync(`DELETE FROM artifact_substats;`);
  await executeSqlSync(`DELETE FROM artifacts;`);
  await executeSqlSync(`DELETE FROM artifact_sets;`);
  await executeSqlSync(`DELETE FROM characters;`);
  await executeSqlSync(`DELETE FROM elements;`);
  await executeSqlSync(`DELETE FROM meta WHERE key = 'seeded';`);

  await seedInitialData(SEED_VERSION);
}

async function seedInitialData(seedVersion: string) {
  const createdAt = now();

  await executeSqlAsync(
    `INSERT OR IGNORE INTO elements (id, name, icon, color) VALUES (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?)`,
    [
      1, '炎', '🔥', '#ff8b58',
      2, '水', '💧', '#5dc4ff',
      3, '雷', '⚡', '#d3f9ff',
      4, '風', '🍃', '#a3e38f',
      5, '岩', '⛰️', '#d9c27b',
      6, '氷', '❄️', '#9ad4ff',
      7, '草', '🌿', '#a3e38f'
    ]
  );

  const weights1 = JSON.stringify({ 'ATK%': 1 });
  const weights2 = JSON.stringify({ ElementalMastery: 1 });
  const weights3 = JSON.stringify({ 'ATK%': 1 });
  const weights4 = JSON.stringify({ 'ATK%': 1 });
  const weights5 = JSON.stringify({ 'ATK%': 1 });
  const weights6 = JSON.stringify({ 'ATK%': 1 });
  const weights7 = JSON.stringify({ 'ATK%': 1 });
  const weights8 = JSON.stringify({ 'ATK%': 1 });
  const weights9 = JSON.stringify({ 'ATK%': 1 });
  const weights10 = JSON.stringify({ 'ATK%': 1 });
  const weights11 = JSON.stringify({ 'ATK%': 1 });
  const weights12 = JSON.stringify({ 'ATK%': 1 });


  await executeSqlAsync(
    `INSERT OR IGNORE INTO characters (id, name, elementId, role, preferredWeights, portraitUri, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      1, 'ディルック', 1, 'アタッカー', weights1, '/assets/characters/ディルック.webp', createdAt, createdAt,
      2, 'フィッシュル', 3, 'サブアタッカー', weights2, '', createdAt, createdAt,
      3, 'クレー', 1, 'アタッカー', weights3, '', createdAt, createdAt,
      4, '甘雨', 1, 'アタッカー', weights4, '/assets/characters/甘雨.webp', createdAt, createdAt,
      5, '胡桃', 1, 'アタッカー', weights5, '', createdAt, createdAt,
      6, '宵宮', 1, 'アタッカー', weights6, '', createdAt, createdAt,
      7, '楓原万葉', 1, 'バッファ', weights7, '', createdAt, createdAt,
      8, '珊瑚宮心海', 1, 'ヒーラー', weights8, '', createdAt, createdAt,
      9, '香菱', 1, 'サブアタッカー', weights9, '', createdAt, createdAt,
      10, '北斗', 1, 'バッファ', weights10, '', createdAt, createdAt,
      11, '九条裟羅', 1, 'バッファ', weights11, '', createdAt, createdAt,
      12, '雷電将軍', 1, 'アタッカー', weights12, '', createdAt, createdAt,
    ]
  );

  await executeSqlAsync(
    `INSERT OR IGNORE INTO artifact_sets (id, setName, piece2, piece4, setBonus, createdAt) VALUES (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?)`,
    [
      1, '古華の余韻', '元素熟知 +80', '元素熟知が25%アップ', '元素反応ダメージを強化', createdAt,
      2, '千岩牢固', 'HP +20%', '攻撃力 +20%', 'オーバーシールド強化', createdAt,
      3, '翠緑の影', '風元素ダメージ +15%', '風元素ダメージ +25%', '拡散反応が強化', createdAt
    ]
  );

  await executeSqlAsync(
    `INSERT OR IGNORE INTO artifacts (id, uuid, name, part, mainStat, level, rarity, setId, setName, characterId, element, createdAt, updatedAt, syncStatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      1, 'artifact-1', '炎の花', 'flower', 'HP', 20, 5, 1, '古華の余韻', 1, '炎', createdAt, createdAt, 'local',
      2, 'artifact-2', '炎の羽', 'plume', 'ATK', 20, 5, 1, '古華の余韻', 1, '炎', createdAt, createdAt, 'local',
      3, 'artifact-3', '烈風の時計', 'sands', 'ElementalMastery', 16, 5, 3, '翠緑の影', 1, '風', createdAt, createdAt, 'local',
      4, 'artifact-4', '雷の杯', 'goblet', 'ElectroDMGBonus', 20, 5, 3, '翠緑の影', 2, '雷', createdAt, createdAt, 'local',
      5, 'artifact-5', '輝く冠', 'circlet', 'CritRate', 12, 5, 2, '千岩牢固', 1, '岩', createdAt, createdAt, 'local'
    ]
  );

  await executeSqlAsync(
    `INSERT OR IGNORE INTO artifact_substats (artifactId, statKey, value) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?)`,
    [
      1, 'ATK%', 7.0,
      1, 'CritRate', 3.9,
      1, 'ElementalMastery', 19,
      2, 'CritDMG', 7.8,
      2, 'ATK%', 5.8,
      3, 'ElementalMastery', 46,
      3, 'EnergyRecharge', 5.2,
      4, 'CritRate', 3.3,
      4, 'CritDMG', 7.0,
      4, 'ATK%', 5.8,
      5, 'CritRate', 6.6,
      5, 'ATK%', 6.6
    ]
  );

  await executeSqlAsync(
    `INSERT OR REPLACE INTO meta (key, value) VALUES ('seeded', ?);`,
    [seedVersion]
  );
}
