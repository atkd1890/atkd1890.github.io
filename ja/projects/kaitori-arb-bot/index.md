# kaitori-arb-bot：販売価格と買取価格の比較

プロジェクト詳細。2026 から、進行中。

JAN コードごとに日本のネット価格と買取価格を比べるボット。ポイントを引き、送料を足し、利益が十分なら Telegram で知らせる。流れは最初から最後まで動くが、価格の多くはまだテスト用の仮の数字。

## 概要

**10** コミット

**4** デプロイ

**7** リリース

**2** workflow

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

動かす場所 **GitHub Actions** **Docker** **n8n**

一緒に使うもの **Claude Code** **mise**

GitHub から読み取り：リポジトリの言語、設定ファイル、workflow。

## コード

08/08 から 01/02 までの累計コミット：10 0 5 10 10

08/08 10/21 01/02

kaitori-arb-bot の累計コミット。

**PR 1** 雑務 2026/12/28 1 コミット

main へ直接 2026/12/28 2 コミット

main へ直接 2026/12/23 1 コミット

main へ直接 2026/12/03 1 コミット

main へ直接 2026/10/19 1 コミット

main へ直接 2026/10/17 1 コミット

main へ直接 2026/08/09 2 コミット

main へ直接 2026/08/08 1 コミット

**main**

枝は main に取り込んだ PR、中空の点は開いている PR、main 上の点は直接のコミット。古いものは月ごとにまとめた。

## デプロイの工程

ワークフロー Build and Publish Docker Image のファイルから読んだもの。失敗した工程で止まる。

push のたび

1. **Build and push Docker image** docker push

公開

| Workflow, Job | いつ動くか |
| --- | --- |
| Build and Publish Docker Image build-and-push-image | push |
| Deploy n8n Workflow deploy | 手動 |

## 状態

Build and Publish Docker Image

最新：12/28, 00:50、成功

4 回のうち 4 回が成功。

一マスが一回の実行、08/08 から現在まで：成功 、失敗 、キャンセル 。日本時間。
