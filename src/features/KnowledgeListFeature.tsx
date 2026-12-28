import MarkdownIt from 'markdown-it';
import type { Knowledge } from '../models/knowledge.model.js';
import { Layout } from './Layout.js';

const markdown = new MarkdownIt();

interface Props {
  userName: string;
  knowledges: Knowledge[];
}

function formatDate(timestamp: number) {
  const date = new Date(timestamp * 1000); // 秒の数字を日付に変える

  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // 0 から始まるため +1 する
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
}

/*getElementById('knowledgePost')?.addEventListener('click', () => {

});*/

/**
 * ナレッジの投稿フォームと一覧を表示する画面
 *
 * 変更点: フォームを送信できるようにし、一覧の表示を ID から本文に変えた
 */
export function KnowledgeListFeature({ userName, knowledges }: Props) {
  return (
    <Layout title="ナレッジ一覧">
      <p>
        こんばんは
        <span class="text-blue-500 font-bold">{userName}</span>
        さん
      </p>
      {/*
        「投稿」を押すと、入力内容が `POST /knowledges` に送られる (受け取るのは router.ts)
        画面はサーバーで HTML にしてから送るため、`onSubmit` ではなくフォームの標準機能を使う
      */}
      <form action="/knowledges" method="post">
        <div class="textbox">
          {/* `name` はサーバーで本文を取り出すときの名前、`required` は空のままの送信を防ぐ */}
          <textarea name="content" placeholder="ナレッジを入力" required></textarea>
        </div>
        <button type="submit">投稿</button>
      </form>
      {/* ナレッジが 1 件以上あれば一覧を、なければ 0 件のメッセージを表示する */}
      {knowledges.length ? (
        <ul>
          {knowledges.map((knowledge) => (
            // `key` は 1 件ずつを見分けるための目印で、画面には表示されない
            <li id="knowledgePost" key={knowledge.knowledgeId}>
              {knowledge.authorName}
              <div
                class="markdown"
                dangerouslySetInnerHTML={{
                  __html: markdown.render(knowledge.content),
                }}
              />
              <div class="knowledge-is-open">
                <p>作成日時：{formatDate(knowledge.createdAt)}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul>
          <li>投稿済みのナレッジは 0 件です</li>
        </ul>
      )}
    </Layout>
  );
}
