import { glob, mkdir, readFile, writeFile } from 'node:fs/promises';

import type { Knowledge } from './knowledge.model.js';

async function getAll(): Promise<Knowledge[]> {
  const files = await Array.fromAsync(glob('./storage/**/*.json'));

  const knowledges = await Promise.all(files.map((file) => readFile(file, 'utf-8').then(JSON.parse)));

  return knowledges.sort((a, b) => b.createdAt - a.createdAt);
}

/**
 * ナレッジを 1 件保存する (なければ作成、あれば上書き)
 *
 * 変更点: 何もしない仮の実装だったものを、ファイルに保存するように実装した
 *
 * @param knowledge 保存するナレッジ
 */
async function upsert(knowledge: Knowledge): Promise<void> {
  // 記事データをJSON文字列に変換する
  // オブジェクトのままではファイルに書き込めず、`getAll` も JSON として読み込むため
  const content = JSON.stringify(knowledge);
  // 記事IDをファイル名として、storageフォルダに記事データを保存する
  // ID は 1 件ごとに違うので、ほかの記事を上書きしない
  await mkdir('./storage', { recursive: true });
  
  await writeFile(`./storage/${knowledge.knowledgeId}.json`, content);
}

export const KnowledgeRepository = {
  // biome-ignore lint/suspicious/noExplicitAny: TODO: (学生向け) 実装する
  getByKnowledgeId: (_: string): Promise<Knowledge> => undefined as any,

  // biome-ignore lint/suspicious/noExplicitAny: TODO: (学生向け) 実装する
  getByAuthorId: (_: string): Promise<Knowledge[]> => undefined as any,

  getAll,

  upsert,

  // biome-ignore lint/suspicious/noExplicitAny: TODO: (学生向け) 実装する
  deleteByKnowledgeId: (_: string): Promise<void> => undefined as any,
};
