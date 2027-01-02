# FAQ

このサイトを初めて開いた人が持ちそうな 10 の疑問。

## 仕事について

### 公開リポジトリがほとんどないのはなぜ？

仕事の多くは非公開リポジトリ、会社のリポジトリ、または公開できない契約の下にある。このサイトが見せるのは数字で、コードではない。

根拠： [決定 2](https://atkd1890.github.io/2026/ja/decisions/devlog/#d2) [決定 15](https://atkd1890.github.io/2026/ja/decisions/devlog/#d15)

### では何を信じればいい？

出どころのある数字。コミット、作成日、言語、工程はビルド時に GitHub から直接読み、手では入力しない。

根拠： [決定 17](https://atkd1890.github.io/2026/ja/decisions/devlog/#d17)

### codename とは？

契約のある受託プロジェクトの本名の代わりに使う名前。登録ファイルは本名を受け付けず、デプロイのたびに漏れがないかスキャンする。

根拠： [決定 3](https://atkd1890.github.io/2026/ja/decisions/devlog/#d3) [決定 15](https://atkd1890.github.io/2026/ja/decisions/devlog/#d15)

## このサイトについて

### 記事は人が書く？ それとも AI？

両方。エージェントが提案して下書きし、人が決めて確認する。エージェントが下書きした記事には AI 支援の表示がある。

### 数字はどのくらい新しい？

一日に一度、そして変更がマージされるたびに読み直す。

根拠： [決定 1](https://atkd1890.github.io/2026/ja/decisions/devlog/#d1)

### サーバーやデータベースがないのはなぜ？

面倒を見るものをなくすため。検索、共有画像、図はすべてビルド時に作り、GitHub は静的ファイルを配るだけ。

根拠： [決定 1](https://atkd1890.github.io/2026/ja/decisions/devlog/#d1) [決定 8](https://atkd1890.github.io/2026/ja/decisions/devlog/#d8)

### 読者を追跡している？

計測用のスクリプトはない。サイト自身のもの以外のスクリプトはブラウザーが止める。

根拠： [決定 8](https://atkd1890.github.io/2026/ja/decisions/devlog/#d8)

## 再利用と連絡先

### 記事やコードを再利用できる？

できる。記事は CC BY 4.0 で、出典を書けばよい。記事内のコードは MIT。

### 自分のエージェントに読ませてもいい？

いい。機械向けの版があり、キーは要らない。[AI 向け API](https://atkd1890.github.io/2026/ja/api/) を参照。

### 連絡方法は？

メールは [hi@atkd1890.me](mailto:hi@atkd1890.me) へ。
