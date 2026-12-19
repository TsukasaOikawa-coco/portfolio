# 設計事務所向けテンプレート（サンプル：山並建築設計室）

架空の設計事務所「山並建築設計室」のサイトです。
**お客さんごとにコピーして、文章・写真・色を差し替えて使う「ひな形」**です。
建築でいえば「標準プラン」。間取り（構成）は決まっていて、仕上げ（色・写真・文章）を変えて納品します。

> ※ 事務所名・作品・人物・住所・電話番号はすべて架空です。

## ファイルの構成

```
sample-atelier/
├─ index.html      … トップページ（1ページに全部の情報）
├─ work-01〜04.html … 作品の詳細ページ（1作品＝1ファイル。トップの作品カードと番号をそろえる）
├─ css/style.css   … デザイン（色・フォント・配置）
├─ js/main.js      … スマホでメニューを開け閉めする仕組み
└─ images/         … 写真とファビコン（ブラウザのタブに出る小さなマーク）
```

トップページの並び：
ヒーロー（大きな写真）→ 考え方 → 設計実績 → 家づくりの流れ → 設計料 → 事務所案内 → お知らせ → お問い合わせ

## 新しいお客さん用に作るときの手順

1. `sample-atelier` フォルダを丸ごとコピーして、名前を変える（例：`client-tanaka`）
2. **色を変える**：`css/style.css` のいちばん上、`:root { ... }` の中だけを書き換える
   - `--accent` … 差し色（線や番号の色）。お客さんのロゴの色に合わせると統一感が出る
   - `--bg` / `--bg-sub` … 背景色、`--dark` … お問い合わせ欄とフッターの色
3. **写真を差し替える**：`images/` の中の写真を、**同じファイル名で上書き**するのがいちばん簡単
   - `hero.jpg`（横長 1800×1200px 程度）… トップの大きな写真
   - `work-01.jpg`〜 … 作品の写真（横長 3:2）
   - `about.jpg`（縦長 1200×1500px 程度）… 代表者や事務所の写真
   - 1枚 300KB 以下が目安（重いと表示が遅くなる）。[squoosh.app](https://squoosh.app/) で軽くできる
4. **文章を差し替える**：`index.html` で `▼差し替え` と書かれたコメントの近くを中心に書き換える
   - 事務所名は「山並建築設計室」で検索するとまとめて見つかる（VS Code なら `Ctrl + Shift + H` で一括置換）
   - 写真の `alt="..."` は「写真に何が写っているか」の説明。目の不自由な方の読み上げや検索に使われるので必ず書く
5. **公開前に必ず**：`<meta name="robots" content="noindex">` の1行を削除する（サンプルを検索に載せないための設定）。フッターの「※ このサイトは制作サンプルです」の行も削除する
   - 各ページの一番上にある黒い帯（`<div class="sample-bar">`）も削除する。ポートフォリオへ戻るための、サンプル専用の帯です

## よくある追加作業

- **作品を増やす**：`work-01.html` をコピーして `work-02.html` にし、中身を書き換える。トップの `index.html` では `<li class="work-card">〜</li>` を1つコピーして、リンク先を `work-02.html` に変える
- **お知らせを追加**：`<ul class="news-list">` の中の、いちばん上の `<li>` をコピーして上に貼る
- **お問い合わせフォームを付けたい**：静的なHTMLだけではメールを送れないので、外部のフォームサービス（Googleフォーム、formrun など）を埋め込む

## 写真の出典（サンプル用）

このサンプルの写真は、無料写真サイト **[Unsplash](https://unsplash.com/)** のものです（2026年12月に取得）。
**[Unsplashライセンス](https://unsplash.com/license)** で公開されていて、商用でも無料・許可不要・クレジット表記不要で使えます（表記は「あると喜ばれる」程度の任意）。
禁止されているのは主に「写真をそのまま（加工せず）売ること」と「Unsplashのような写真配布サービスを作ること」です。
サイズ調整・切り抜き・圧縮はこちらで行っています。

| ファイル | 写真 | 撮影者 |
|---|---|---|
| `images/hero.jpg` | [unsplash.com/photos/Q9ttGXgFYFk](https://unsplash.com/photos/Q9ttGXgFYFk) | Franco Debartolo |
| `images/work-01.jpg` | [unsplash.com/photos/POycdKPE8KQ](https://unsplash.com/photos/POycdKPE8KQ) | Oliur |
| `images/work-02.jpg` | [unsplash.com/photos/xScfyxth0U0](https://unsplash.com/photos/xScfyxth0U0) | Declan Sun |
| `images/work-03.jpg` | [unsplash.com/photos/WzRAL_jsb2k](https://unsplash.com/photos/WzRAL_jsb2k) | Alex Shu |
| `images/work-04.jpg` | [unsplash.com/photos/pNGEpdVbjos](https://unsplash.com/photos/pNGEpdVbjos) | Céline Druguet |
| `images/about.jpg` | [unsplash.com/photos/5UJr0JMKkGo](https://unsplash.com/photos/5UJr0JMKkGo) | Declan Sun |

> **お客さんに納品するときの注意**：施工事例・設計実績の欄にフリー素材を載せると、**「この会社が建てた家」だと誤解させてしまいます**。
> 実績の写真は必ずお客さん自身の写真に差し替えてください。フリー素材を使ってよいのは、イメージ写真（背景や雰囲気づくり）だけです。
> 写真ページのURL（上の表）を残しておけば、あとで「どこの写真？」と聞かれても答えられます。

## 確認のしかた

`index.html` をブラウザにドラッグ＆ドロップすれば表示できます。
スマホでの見え方は、ブラウザで `F12` →  左上のスマホのアイコンで確認できます（幅 768px / 960px で切り替わります）。

## 公開前の設定（検索・SNS・改行）

- **検索とSNSの設定**：各ページの `<head>` に、コメントで囲んだ `canonical`・`og:url`・`og:image` の3行がある。`https://www.example.com/` を本番の住所に書き換えて、コメントの印を外す（SNSでシェアされたときの画像は、https から始まる住所でないと出ない）
- **会社・事務所の情報**：`index.html` の `<script type="application/ld+json">` の中の、住所・電話・URLを本物にする。検索エンジンが「どこの、何の会社か」を読み取るための情報で、地域名で探す人に見つけてもらいやすくなる
- **日本語の改行**：見出し・表・リストには、文節の切れ目に `<wbr>` が入っていて、そこでだけ改行するようにしてある（「設計しま／す」のような折れ方を防ぐ）。文章を差し替えたら `<wbr>` も入れ直す。入れなくても表示は崩れないが、改行の位置が不自然になることがある
- **スマホの相談ボタン**：スマートフォンでは画面の下に「設計の相談をする」ボタンが出る（お問い合わせ欄とフッターが見えている間は隠れる）。文言は各ページの `<a class="sp-cta">` で変える
