import { Knowledge } from '../models/knowledge.model.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';

/**
 * ナレッジを新しく作って保存する (進行役)
 *
 * 変更点: 投稿機能のために新しく追加した
 *
 * 作り方は Knowledge に、保存の仕方は KnowledgeRepository に任せ、ここでは順番だけを決める。
 * `ctx` ではなく必要な値だけを受け取ることで、HTTP の都合を知らなくて済むようにしている。
 *
 * @param content ナレッジの本文
 * @param authorId ナレッジの作成者の ID (名前は重複する可能性があるため、ID を使う)
 */
export async function createKnowledgeController(content: string, authorId: string, authorName: string): Promise<void> {
  // ID と作成日時は `create` が付けてくれる
  const knowledge = Knowledge.create(content, authorId, authorName);

  // 保存が終わる前に一覧へ戻ると、投稿が表示されないことがあるため `await` で待つ
  await KnowledgeRepository.upsert(knowledge);
}
