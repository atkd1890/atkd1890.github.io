# devlog：誰の仕事も漏らさずに自分の仕事を見せるサイト

プロジェクト詳細。2026/11/12 から、進行中。AI 支援。

今読んでいるサイトの作り方。デザイン、道具、決定、デプロイの工程、テスト。

## 概要

**5.7 KB** トップページの JavaScript

**11 KB 未満** 圧縮後の CSS

**9** デプロイごとの工程

**23** 記録した決定

**4** workflow

**3** 言語

## [記事](https://atkd1890.github.io/2026/ja/posts/)[2 件`/posts`](https://atkd1890.github.io/2026/ja/posts/)

11/13 [devlog の最初の版：Eleventy で作り直し、三言語、全記事を検索](https://atkd1890.github.io/2026/ja/posts/eleventy-rebuild/)

11/12 [仕事の大半が非公開でも、GitHub だけでポートフォリオを作る](https://atkd1890.github.io/2026/ja/posts/github-native-portfolio/)

## [決定と学び](https://atkd1890.github.io/2026/ja/decisions/devlog/)[`/decisions/devlog`](https://atkd1890.github.io/2026/ja/decisions/devlog/)

エージェントが提案して実装し、人が決めて確認する。大きな選択はすべて、その代償とともに記録する。

新しい決定

[25 プロジェクトの状態と git ツリーは GitHub から 12/27](https://atkd1890.github.io/2026/ja/decisions/devlog/#d25)[24 コミットと PR は週に一度読み、三つの仕事に使う 12/27](https://atkd1890.github.io/2026/ja/decisions/devlog/#d24)[23 チェックは減らさず、GitHub Actions の使用時間を減らす 12/27](https://atkd1890.github.io/2026/ja/decisions/devlog/#d23)

変えることになった決定

12/04 リポジトリは公開、コードも見せる対象 リポジトリは非公開、公開はビルド結果だけ

12/05 すべてのコミットに noreply メールを使う リポジトリが非公開なので、作者名だけを確認

12/05 GitHub 標準の自動マージを待つ 専用のワークフローが CI を待ってマージ

## デザイン

Code

#d0c2fe #c8baf6

Design

#f8be97 #f0b68f

Game

#fdb8b4 #f7afab

Produce

#e7baed #dfb2e5

Writing

#e0cb8b #d8c384

Manga

#f8b6d4 #efaecc

Film

#a6d1fd #9ac9fa

Automation

#9bdeb9 #93d6b1

Video

#86dde7 #7ed4de

Shop

#bfd699 #b7ce92

背景

#f1f0ed #202022

文字

#29292b #e9e7e2

補助の文字

#62615e #a6a49f

線

#d4d2cd #3c3c3f

淡い背景

#e5e3df #2b2b2e

前のコードがライト、後がダーク。分野ごとの色はどのページでも同じ。

Archivo、サイト全体で一つの書体

40 1771 コミット

24 新しいトップページ

18 本文、行間 1.5

15 注釈、ラベル、日付

どこでも使う四つの部品

Code ラベル、必ず文字付き 一マスが 1 コミット git ブランチの節 チップのピン、中空は空

## 構成

Eleventy が静的ページを作り、素の CSS は上のデザインの色と文字サイズだけを読む。実行時に AI モデルは呼ばない。エージェントが下書きした記事には AI 支援の表示がある。

フレームワーク **Eleventy** 3.2

言語 **TypeScript** 7.1 **Node** 22.23

テスト **Playwright** 1.66 **axe** 4.14 **Lighthouse** 13.9

コードの整理 **Prettier** 3.10 **ESLint** 10.17 **Stylelint** 18.3 **html-validate** 11.30

図、検索 **Mermaid** 12.4 **Pagefind** 1.6

共有画像 **Playwright** 1.66

動かす場所 **GitHub Actions** **GitHub Pages**

一緒に使うもの **Claude Code** **mise**

GitHub から読み取り：リポジトリの言語、設定ファイル、workflow。

## コード

11/12 から 12/31 までの累計コミット：81 0 50 100 81

11/12 12/07 12/31

devlog の累計コミット。

main へ直接 12/31 1 コミット

**PR 74** 文書 12/28 1 コミット

**PR 73** 修正 12/28 1 コミット

**PR 70** 雑務 12/28 1 コミット

**PR 69** 文書 12/28 1 コミット

**PR 68** 修正 12/28 1 コミット

**PR 67** 機能 12/28 13 コミット

**PR 65** 機能 12/28 1 コミット

**2026年12月** （残り）, 22 件の PR 96 コミット

**2026年11月**, 18 件の PR 60 コミット

**main**

枝は main に取り込んだ PR、中空の点は開いている PR、main 上の点は直接のコミット。古いものは月ごとにまとめた。

## テスト

**196** ユニットテスト

**53** e2e シナリオ

**≥ 95** Lighthouse スコア、下回れば失敗

## デプロイの工程

ワークフロー Deploy のファイルから読んだもの。失敗した工程で止まる。

main へ push、毎日

1. **check** npm run check
2. **Build** npm run build
3. **check-data** node scripts/check-data.js
4. **og** npm run og
5. **budget** npm run budget
6. **Yearly snapshots** snapshots ブランチ
7. **Leak guard** node scripts/leak-guard.js
8. **Publish** atkd1890.github.io
9. **Live site** node scripts/check-live.js

GitHub Pages

コードを確認 ビルド 追加で生成 ビルド結果を計測 漏えいを防ぐ 公開

| Workflow, Job | いつ動くか |
| --- | --- |
| CI check, gitleaks, auto-merge | pull request |
| Deploy gitleaks, build | push、毎日、手動 |
| Monitor links | 月曜 09:41 JST、手動 |
| Snapshot snapshot | 毎年 12/31、12:00 JST、手動 |

## 状態

Deploy

最新：12/31, 10:43、成功

100 回のうち 97 回が成功、2 回はキャンセル。失敗 1 回はすべて 12/28。

CI

最新：12/31, 09:08、成功

100 回のうち 89 回が成功、3 回はキャンセル。失敗 8 回、最後は 12/27。

Monitor

最新：12/28, 16:21、成功

96 回のうち 92 回が成功。失敗 4 回はすべて 11/13 と 11/14。

Snapshot

最新：12/27, 22:11、成功

1 回のうち 1 回が成功。

一マスが一回の実行、11/12 から現在まで：成功 、失敗 、キャンセル 。日本時間。

## 更新したばかりのパッケージ

12/31 1 個

12/28 Eleventy 3.2.0

12/27 Stylelint 18.3.0、ほか 1 個

12/25 Playwright 1.66.1、html-validate 11.30.0、Lighthouse 13.9.1、ほか 2 個

12/23 1 個

11/08 から 17 回、44 個。PR は Dependabot が作成。
