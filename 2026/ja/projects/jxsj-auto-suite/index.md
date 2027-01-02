# jxsj-auto-suite：ゲーム「Kiếm Thế」の自動化ツール

プロジェクト詳細。2016 から、進行中。

PC ゲーム「Kiếm Thế」の自動化ツール。バージョン 2 として書き直し中。判断はゲームの外でテストできる C# アプリが行い、ゲーム内で動くのは薄い Lua の層だけ。両者はファイルでやり取りする。

## 概要

**12** コミット

**3** リリース

**2** workflow

**11** 自動テスト

## 構成

フレームワーク **.NET**

言語 **Python** **C#** **Lua**

テスト **xUnit**

動かす場所 **GitHub Actions**

一緒に使うもの **Claude Code** **mise**

GitHub から読み取り：リポジトリの言語、設定ファイル、workflow。

## コード

12/22 から 12/31 までの累計コミット：12 0 10 20 12

12/22 12/27 12/31

jxsj-auto-suite の累計コミット。

main へ直接 12/28 2 コミット

main へ直接 12/23 3 コミット

main へ直接 12/22 7 コミット

main へ直接 2018/08/05 1 コミット

main へ直接 2017/03/01 1 コミット

main へ直接 2017/02/09 1 コミット

main へ直接 2017/01/16 1 コミット

main へ直接 2016/07/26 1 コミット

**main**

枝は main に取り込んだ PR、中空の点は開いている PR、main 上の点は直接のコミット。古いものは月ごとにまとめた。

## テスト

**11** ユニットテスト

## デプロイの工程

ワークフロー CI のファイルから読んだもの。失敗した工程で止まる。

push のたび

1. **Build solution** dotnet build
2. **Run unit tests** dotnet test

コードを確認 ビルド

| Workflow, Job | いつ動くか |
| --- | --- |
| CI dotnet, lua-and-schemas | push、pull request |
| Release Windows Bundle build-release | タグ v*、手動 |

## 状態

CI

最新：12/28, 01:31、成功

9 回のうち 9 回が成功。

一マスが一回の実行、12/22 から現在まで：成功 、失敗 、キャンセル 。日本時間。
