# gentei-ev-bot：限定品抽選の締切通知

プロジェクト詳細。2026 から、進行中。

トレカ、スニーカー、フィギュアなど日本の限定品の抽選を集め、応募と支払いの締切を Telegram で知らせるためのボット。通知は送る前に記録するので、途中で失敗しても次の回に送り直す。

## 概要

**10** コミット

**4** デプロイ

**6** リリース

**2** workflow

**7** 自動テスト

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

08/09 から 01/02 までの累計コミット：10 0 5 10 10

08/09 10/21 01/02

gentei-ev-bot の累計コミット。

main へ直接 2026/12/28 4 コミット

main へ直接 2026/12/23 1 コミット

main へ直接 2026/12/03 1 コミット

main へ直接 2026/10/19 1 コミット

main へ直接 2026/10/17 1 コミット

main へ直接 2026/08/09 2 コミット

**main**

枝は main に取り込んだ PR、中空の点は開いている PR、main 上の点は直接のコミット。古いものは月ごとにまとめた。

## テスト

**7** ユニットテスト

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

一マスが一回の実行、08/09 から現在まで：成功 、失敗 、キャンセル 。日本時間。

## 更新したばかりのパッケージ

12/28 flask 3.1.3、pytest 9.0.3、ほか 3 個

11/08 から 1 回、5 個。PR は Dependabot が作成。
