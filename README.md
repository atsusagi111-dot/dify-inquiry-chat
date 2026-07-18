# 社内問い合わせAI (Dify連携チャットボット)

就業規則や社内ルールについて質問できる社内向けチャットボットです。Dify の Chat Messages API(ストリーミング)と連携しています。

## 使用技術

| 種類 | 名前 | 説明 |
|---|---|---|
| 言語 | TypeScript | JavaScriptに型を付けて安全性を高めた言語 |
| フレームワーク | React | UIを部品(コンポーネント)の組み合わせで作るライブラリ |
| ビルドツール | Vite | 開発サーバー起動やビルドを高速に行うツール |
| CSS | Tailwind CSS / PostCSS / Autoprefixer | クラス名だけでスタイリングできるCSSツール一式 |
| アイコン | lucide-react | SVGアイコンをReactで扱うライブラリ |
| Lint | ESLint | コードの書き方をチェックするツール |
| 外部API | Dify Chat Messages API | チャット応答を生成するAI連携先(fetch + SSEで実装) |

## セットアップ

```bash
npm install
cp .env.example .env
```

`.env` に Dify アプリの API キーを設定してください(Dify Studio > 対象アプリ > APIアクセス で発行できます)。

```
VITE_DIFY_API_URL=https://api.dify.ai/v1
VITE_DIFY_API_KEY=your-api-key-here
```

セルフホスト版の Dify を使う場合は `VITE_DIFY_API_URL` を自分の環境のURLに書き換えてください。

## 開発サーバー起動

```bash
npm run dev
```

http://localhost:5173 で確認できます。

## その他のコマンド

```bash
npm run build      # 本番ビルド
npm run lint       # ESLintチェック
npm run typecheck  # TypeScriptの型チェック
```
