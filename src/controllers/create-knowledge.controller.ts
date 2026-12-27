import { Knowledge } from '../models/knowledge.model.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';

export async function createKnowledgeController(content: string, authorId: string): Promise<void> {
  const knowledge = Knowledge.create(content, authorId);

  await KnowledgeRepository.upsert(knowledge);
}
