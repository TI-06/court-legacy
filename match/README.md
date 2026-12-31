# Court Legacy 4 on 4

スマホ横持ちで遊ぶ4人制バレーボール。Cloudflare Workers Builds のルートは `/match` です。既存の育成ゲームのデータベースは使用しません。

## 実行

- `npx wrangler dev` で起動し、別々のブラウザで同じURLを開く。
- 片方で「ルームを作る」を選択して、もう一方で6桁の番号を入力。双方で4人を選び、準備完了にするとカウントダウン後に開始する。
- 左スティックで移動して、右のボタンでコースとプレーを選択。5点先取。結果画面で再編成できます。

## 保守

- `worker.mjs` が部屋の作成、参加、4人の重複検査、開始、入力中継、退室を担当。待機は15分、試合は45分で終了します。切断時の途中再開には対応していません。
- `client.js` が描画と試合進行を担当。対戦は20Hzで入力を交換し、1区間を5回に分けて計算します。友人同士の対戦用で、ランキングやサーバーによる勝敗検証はありません。
- `site` が配信用ファイル。HTMLとWebPはそのまま配信します。クライアントを変更した場合は、このディレクトリで次のコマンドを実行して出力もコミットします。

```sh
npm install --no-save --package-lock=false three@0.180.0 esbuild@0.25.10
node rebuild.mjs
```

Worker公開前の確認には `node --check worker.mjs && node --check site/match.js` と `npx wrangler deploy --dry-run` を使います。
