import { Hono } from 'hono';
import { createKnowledgeController } from './controllers/create-knowledge.controller.js';
import { getAllKnowledgesController } from './controllers/get-all-knowledges.controller.js';

export interface Variables {
  /**
   * Signed-in User の一意な ID
   */
  userId: string;

  /**
   * Signed-in User の名前 (重複する可能性あり)
   */
  userName: string;
}

export const router = new Hono<{ Variables: Variables }>();

router.get('/', (ctx) => {
  // MEMO: `ctx.get(keyof Variables)` によって、必要に応じて値を利用できる
  const userId = ctx.get('userId');
  const userName = ctx.get('userName');
  console.log(`Signed-in : ${userName} (${userId})`);

  // MEMO: Controller は Context を直接受け取らず、必要な情報のみを引数に受け取る
  return ctx.html(getAllKnowledgesController(userName));
});

/**
 * ナレッジの投稿を受け付ける
 *
 * 変更点: 投稿フォームの送信先 (`action="/knowledges"`) として新しく追加した
 *
 * 送られてきた値を取り出して Controller に渡し、最後に一覧へ戻す。
 */
router.post('/knowledges', async (ctx) => {
  // フォームで送られてきたデータを、`{ content: '...' }` の形で受け取る
  const body = await ctx.req.parseBody();
  // 'content' は、フォームの `<textarea name="content">` の name に対応する
  const content = body['content'];

  // フォームの値は送る人が書き換えられるため、作成者の ID はログイン情報から取り出す
  const authorId = ctx.get('userId');

  const authorName = ctx.get('userName');

  // ファイルが送られたり、何も送られなかったりすることもあるため、文字列でなければ保存せずに断る
  if (typeof content !== 'string') {
    return ctx.text('本文を入力してください', 400);
  }

  await createKnowledgeController(content, authorId, authorName);

  // 一覧へ移動させることで、再読み込みしても同じ内容が二重に投稿されない
  return ctx.redirect('/');
});
