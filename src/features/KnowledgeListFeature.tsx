import type { Knowledge } from '../models/knowledge.model.js';
import { Layout } from './Layout.js';

interface Props {
  userName: string;
  knowledges: Knowledge[];
}

export function KnowledgeListFeature({ userName, knowledges }: Props) {
  return (
    <Layout title="ナレッジ一覧">
      <p>
        こんばんは <span class="text-blue-500 font-bold">{userName}</span> さん
      </p>
      <form action="/knowledges" method="post">
        <div class="textbox">
          <textarea name="content" placeholder="ナレッジを入力" required></textarea>
        </div>
        <button type="submit">
          投稿
        </button>
      </form>
      {knowledges.length ? (
        <ul>
          {knowledges.map((knowledge) => (
            <li key={knowledge.knowledgeId}>
              {knowledge.content}
            </li>
          ))}
        </ul>
      ) : (
        <ul>
          <li>
            投稿済みのナレッジは 0 件です
          </li>
        </ul>
      )}
    </Layout>
  );
}