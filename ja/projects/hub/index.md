# hub：自己紹介のサイト atkd1890.me

プロジェクト詳細。2026/11/08 から、進行中。AI 支援。

VI、EN、JA で読める自己紹介のサイト atkd1890.me。push ごとの工程、コミット数、デプロイ回数、関連記事をまとめた。

## 概要

**86** コミット

**26** デプロイ

**17** リリース

**10** 記録した決定

**3** workflow

**74** 自動テスト

## [記事](https://atkd1890.github.io/ja/posts/)[2 件`/posts`](https://atkd1890.github.io/ja/posts/)

12/26 [新しいトップページ：中央に一人、役割が変わると場面も変わる](https://atkd1890.github.io/ja/posts/new-hub-home/)

11/08 [Hub 公開：パララックスのトップページ、三言語、ライトとダーク](https://atkd1890.github.io/ja/posts/hub-launch/)

## [決定と学び](https://atkd1890.github.io/ja/decisions/hub/)[`/decisions/hub`](https://atkd1890.github.io/ja/decisions/hub/)

新しい決定

[10 Tốn ít phút GitHub Actions hơn mà không bỏ lớp kiểm tra nào 12/27](https://atkd1890.github.io/ja/decisions/hub/#d10)[9 Theme theo hệ thống, lựa chọn giữ trong một lượt ghé 12/26](https://atkd1890.github.io/ja/decisions/hub/#d9)[8 Hub đổi sang layout Avatar, thêm ba vai, bỏ Covers 12/25](https://atkd1890.github.io/ja/decisions/hub/#d8)

変えることになった決定

12/05 Dependabot の PR はすべて手でマージ マイナーとパッチは CI が通れば自動でマージ

12/25 スクロールごとに一役割のパララックス 中央に一人、役割が変わると場面も変わる

12/26 ライトとダークの選択をずっと記憶 一回の訪問だけ記憶し、その後は端末に従う

## デザイン

bg

#fbfbf9 #101214

fg

#15171a #f2f3f1

muted

#5d636b #a3a9b0

line

#dedfda #2b2f33

card

#ffffff #191c1f

accent

#3d6fa5

前のコードが明るいテーマ、後ろが暗いテーマ。色の名前はリポジトリのまま。

## 構成

フレームワーク **Astro** 7.5

言語 **TypeScript** 6.0 **Node** 22.23

テスト **Playwright** 1.66 **axe** 4.14

コードの整理 **Prettier** 3.10

共有画像 **Satori** 0.67 **resvg** 2.6

動かす場所 **GitHub Actions** **Cloudflare Pages**

一緒に使うもの **Claude Code** **mise**

GitHub から読み取り：リポジトリの言語、設定ファイル、workflow。

## コード

11/08 から 01/02 までの累計コミット：86 0 50 100 86

11/08 12/06 01/02

hub の累計コミット。

main へ直接 01/01 1 コミット

**PR 23** 文書 2026/12/28 1 コミット

**PR 22** 雑務 2026/12/28 1 コミット

main へ直接 2026/12/28 2 コミット

**PR 21** CI 2026/12/27 1 コミット

**PR 20** CI 2026/12/27 3 コミット

main へ直接 2026/12/27 1 コミット

main へ直接: [新しいトップページ：役割で場面が変わる](https://atkd1890.github.io/ja/posts/new-hub-home/) 2026/12/26 8 コミット

**2026年12月** （残り）, 3 件の PR 12 コミット

**2026年11月** 58 コミット

**main**

枝は main に取り込んだ PR、中空の点は開いている PR、main 上の点は直接のコミット。古いものは月ごとにまとめた。

## テスト

**39** ユニットテスト

**35** e2e シナリオ

## デプロイの工程

ワークフロー CI のファイルから読んだもの。失敗した工程で止まる。

push のたび

1. **Format** npm run format:check
2. **Type-check** npm run typecheck
3. **Unit test** npm test
4. **Build** npm run build
5. **PII scan** npm run pii
6. **E2E と axe** npm run test:e2e
7. **Lighthouse** node

コードを確認 ビルド ビルド結果を計測 漏えいを防ぐ

| Workflow, Job | いつ動くか |
| --- | --- |
| CI check, secrets, auto-merge | push、pull request |
| Monitor links | 月曜 11:00 JST、手動 |
| Deploy check production | push、月曜 12:00 JST、手動 |

## 状態

CI

最新：01/01, 19:55、失敗

97 回のうち 89 回が成功。失敗 8 回、最後は 01/01。

Deploy check

最新：12/28, 19:59、成功

36 回のうち 33 回が成功。失敗 3 回はすべて 11/12 と 12/26。

Monitor

最新：12/28, 18:21、成功

8 回のうち 8 回が成功。

一マスが一回の実行、11/08 から現在まで：成功 、失敗 、キャンセル 。日本時間。

## 更新したばかりのパッケージ

01/01 Astro 7.5.4、satori 0.67.2、ほか 1 個

12/27 Astro 7.5.3、Playwright 1.66.1、satori 0.67.1

12/26 フォント 12 個

12/21 satori 0.67.0

12/20 Astro 7.5.2、Playwright 1.66.0、Prettier 3.10.3、ほか 3 個

11/08 から 12 回、42 個。PR は Dependabot が作成。
