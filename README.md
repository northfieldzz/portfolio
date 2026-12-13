# northfield — personal site

Astroで構築した、ポートフォリオ・開発日記・Discordコミュニティ紹介サイトです。静的サイトとしてビルドし、Vercelへデプロイできます。

## ローカルで起動

Node.js 20.3.0以上とnpmを用意してから実行します。

```sh
npm install
npm run dev
```

型・ページの確認と本番ビルド:

```sh
npm run check
npm run build
```

## サイト情報の更新

- `src/data/site.ts`: 表示名、プロフィールリンク、OSS情報、ホームラボ技術、最新記事、Discord招待URL
- `src/content/blog/`: Markdown記事と記事テンプレート
- `src/pages/about.astro`: プロフィール本文
- `src/pages/discord.astro`: コミュニティの紹介文
- `src/styles/global.css`: 色、タイポグラフィ、レイアウト

公開前に、リンク先・プロジェクトの説明・Zenn記事の日付とタイトルが最新であることを確認してください。Discord招待URLは `src/data/site.ts` の `inviteUrl` に設定すると、参加ボタンが表示されます。未設定の状態では招待リンクは表示されません。

## Markdownで記事を書く

`src/content/blog/`に`.md`ファイルを追加します。`_template.md`をコピーし、Frontmatterのタイトル・概要・公開日・カテゴリを編集してください。記事本文は通常のMarkdownで書けます。

```yaml
---
title: "記事タイトル"
description: "記事一覧に表示する概要"
pubDate: 2026-12-13
category: "HOMELAB"
draft: false
---
```

`draft: true`の記事は一覧と本番ビルドから除外されます。公開するときに`false`へ変更すると、`/blog/ファイル名/`に記事ページが生成され、ブログ一覧とトップページにも表示されます。公開日は新しい記事が先に並ぶよう使われます。

## Vercelへデプロイ

GitHubリポジトリをVercelへImportします。Framework PresetはAstro、Build Commandは `npm run build`、Output Directoryは `dist` です。静的サイトなのでサーバー用Adapterや環境変数は不要です。

Zennの記事一覧へのリンクも併設しています。サイト内の記事はMarkdownファイルで管理できます。
