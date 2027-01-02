# ipo-chusen-bot：IPO 抽選の追跡

プロジェクト詳細。2026 から、進行中。

日本の IPO 抽選の日程を一つのダッシュボードに集め、期限の見落としを防ぐ。証券会社ごとに締切と抽選ルールが違うので、一つの IPO を複数の機会として保存する。

## 概要

**13** コミット

**7** デプロイ

**8** リリース

**2** workflow

**16** 自動テスト

## デザイン

bg

#0a0d12

surface-deep

#070b10

surface-inset

#0b1118

surface-sunken

#0d131b

surface

#111720

surface-2

#151d28

surface-hover

#101a26

accent-soft

#19283a

accent-subtle

#0d1826

line

#263241

line-strong

#3a5068

text

#e8edf3

text-2

#c7d5e6

muted

#8d99a8

faint

#4a5a6a

accent

#5aa7ff

ok

#2dd48f

danger

#ff5c7a

warn

#f2bb46

accent-text

#bcd8ff

warn-text

#ffe2a3

danger-text

#ffc4cf

色の名前はリポジトリのまま。テーマは一つだけ。

## 構成

フレームワーク **Flask**

言語 **Python** **JavaScript** **CSS**

データ **PostgreSQL** **SQLAlchemy** **Beautiful Soup**

テスト **pytest**

コードの整理 **Ruff**

動かす場所 **GitHub Actions** **Docker** **n8n**

一緒に使うもの **Claude Code** **mise**

GitHub から読み取り：リポジトリの言語、設定ファイル、workflow。

## コード

08/09 から 01/02 までの累計コミット：13 0 10 20 13

08/09 10/21 01/02

ipo-chusen-bot の累計コミット。

**PR 1** 雑務 2026/12/28 1 コミット

main へ直接 2026/12/28 2 コミット

main へ直接 2026/12/23 1 コミット

main へ直接 2026/12/03 1 コミット

main へ直接 2026/10/19 1 コミット

main へ直接 2026/10/18 3 コミット

main へ直接 2026/10/17 1 コミット

main へ直接 2026/09/02 1 コミット

**2026年8月** 2 コミット

**main**

枝は main に取り込んだ PR、中空の点は開いている PR、main 上の点は直接のコミット。古いものは月ごとにまとめた。

## テスト

**16** ユニットテスト

## デプロイの工程

ワークフロー Build and Publish Docker Image のファイルから読んだもの。失敗した工程で止まる。

push のたび

1. **Lint** ruff
2. **Test** pytest
3. **Build and push Docker image** docker push

コードを確認 公開

| Workflow, Job | いつ動くか |
| --- | --- |
| Build and Publish Docker Image build-and-push-image | push |
| Deploy n8n Workflow deploy | 手動 |

## 状態

Build and Publish Docker Image

最新：12/28, 00:50、成功

7 回のうち 7 回が成功。

一マスが一回の実行、08/09 から現在まで：成功 、失敗 、キャンセル 。日本時間。
