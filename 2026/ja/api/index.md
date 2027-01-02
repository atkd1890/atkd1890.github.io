# AI 向け API

サイトのすべてに機械向けの版がある。どれも静的ファイルで、キーも登録も要らず、デプロイのたびに作り直す。

## エンドポイント

GET /llms.txt

```
# atkd1890.io
> 一人ですべての役割をこなす人の devlog：コード、デザイン、ゲーム、音楽、物語、映像。

## 記事
- [仕事の大半が非公開でも、GitHub だけでポートフォリオを作る](/2026/ja/posts/github-native-portfolio/index.md)

## データ
- [記事](/2026/ja/api/posts.json)
- [プロジェクト](/2026/ja/api/projects.json)
- [決定](/2026/ja/api/decisions.json)
- [リリース](/2026/ja/api/releases.json)
- [数字](/2026/ja/api/stats.json)

## 利用ルール
- 出典は元記事へのリンクで示す (CC BY 4.0)
- 受託プロジェクトの名前は codename、本名を推測しない
```

## エージェントに貼り付ける文

```
https://atkd1890.github.io/2026/llms.txt を読み、そこにあるファイルをもとに答えて。出典は元記事へのリンクで示すこと。
```

## エージェントへの注意

- 受託プロジェクトの名前は codename、本名を推測しない
- null はデータなしの意味で、0 ではない
- 内容は CC BY 4.0、引用時は出典を書く

## 新しさと言語

- 毎日作り直し、stats.json に最終生成時刻がある
- 英語版と日本語版はパスの先頭に /en、/ja を付ける
- どのページにも Markdown 版を指すタグがある
