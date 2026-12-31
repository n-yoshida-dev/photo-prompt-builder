# 引き継ぎ

`/apps-workflow:handoff` で更新する。**次のセッションが最初に読むファイル。**

**ここには「今どこにいるか」だけを書く。目安 40 行。履歴を積まない。**
超えたら何かが履歴になっている。下の行き先へ移して、ここからは消す。

| 書きたくなったこと | 行き先 |
|---|---|
| 決めたこと・理由・却下した案 | `logs/decisions.md`（`/decide` で追記） |
| ハマったこと・落とし穴・技術的な選択の理由 | `KNOWLEDGE.md` |
| やること・ユーザーへの確認待ち | `TODO.md` |
| やったこと | 書かない。`git log` と PR が持っている |
| 毎回守る手順・環境の注意 | `AGENTS.md`（短く。Claude Code だけの話は `CLAUDE.md`）か `.claude/rules/` |

この型は 2026-09-04 に「現在地のみ」へ改めた。以前の型（決定事項・申し送り・過去の失敗まで持つ）は、
あるアプリで 23 行が 1 か月で 397 行になり、読むだけでコンテキストを食っていた。

## 進捗

```
進捗（TODO.md より自動集計・2026-12-01） / Progress from TODO.md

                     完了率  残り/全体  フェーズ   (done %, open/total, phase)
████████████████████  100%     0 / 3     フェーズ0：立ち上げ（2026-09-06、apps 直下のセッションで実施）
████████████████████  100%     0 / 2     フェーズ1：設計の確認
████████████████████  100%     0 / 10    フェーズ2：MVP 実装
████████████████████  100%     0 / 10    フェーズ2.5：触ってみた意見の反映（2026-10-03）
████████████████████  100%     0 / 2     フェーズ2.6：見た目の方向（2026-10-10。apps 全体のデザイン改善の試行。進め方は `~/workspace/ops/docs/2026-10-10-apps-デザイン改善の進め方.md` 5 節と 8 節）
████████████████████  100%     0 / 4     フェーズ3：公開
████████████████████  100%     0 / 31    合計 / Total
公開まで残り 0 件（上から「フェーズ3：公開」の節まで） / 0 open until release
回答待ち：0 件（回答済み 29 件） / Waiting: 0 open, 29 answered
保留（合計に含めない）：2 件（済み 0 件） / On hold (not in total): 2 open, 0 done
公開後（合計に含めない）：1 件（済み 9 件） / After release (not in total): 1 open, 9 done

前回の区切り（2026-12-01）から：完了 +0 件、タスクの数 +0 件 / Since last checkpoint (2026-12-01): done +0, tasks +0
```

## 現在地

- フェーズ：公開まで完了。https://photo-prompt-builder.n-yoshida.dev/ （前の GitHub Pages の住所からは自動で移る。リポジトリは Public。main に入るたびに `pages.yml` が公開し直す）。ここからは TODO.md「公開後」
- 公開版の iPhone での確かめは 2026-10-18 に済んだ（ChatGPT のアプリが開きプロンプトが全文入る、2 列のスタイル。ユーザーの「1, 3はOK」）
- スマホの 2 列のスタイルで下のカードがずれる件は、今のままにすると決めた（ユーザーの「Aで」。`logs/decisions.md` 2026-10-19）
- 見た目の確認待ち 2 件（W1・W2）は 2026-11-29 に今のままで閉じた（`logs/decisions.md` 2026-11-29）
- 子どもの写真の試しは済んだ（ChatGPT「問題なかった」、Gemini「画像編集もできた。」）。宣伝してよい状態
- Gemini の開くボタンは `/app/download/mobile`（PR #52 で公開。iPhone ではアプリ、PC では今までと同じ `/app`。KNOWLEDGE.md 2026-10-20）。公開版のボタンで iPhone のアプリが開くのは、ユーザーが 2026-10-20 に確かめた
- X（SNS）の宣伝文の案は 2026-10-20 に会話で渡した（リポジトリには置いていない）
- このアプリ専用のドメインは買わず、置き場所は GitHub Pages のままにすると決めた（住所は 2026-12-28 に、共通のドメイン n-yoshida.dev の下に変えた。`logs/decisions.md` 2026-12-28・2026-10-29。10-24 の omoide-prompt.com の決定を置き換え）。専用ドメインへの移行と AdSense は TODO.md「保留」H1・H2。
  X の宣伝は今の住所でしてよい
- 「出典：Claude の自作」の行は外した（PR #61）。画面のいちばん下に Amazon の商品 3 つへの文字のリンクと断り書きを置いた（`feat/amazon-links`。開いただけでは Amazon と通信しない）。
  リポジトリの説明文とホームページの欄は入れた
- 開かれた回数を数える GoatCounter（サイトのコード `omoide-prompt`）を入れた（PR #63）。2026-12-01 に GoatCounter の画面で 1 件数えられたのを確かめた。
  数えた結果は https://omoide-prompt.goatcounter.com （ユーザーのログインが要る）。
  公開版の外部への通信は GoatCounter の 2 件だけ（KNOWLEDGE.md 2026-11-29）
- ライセンスは MIT にした（`logs/decisions.md` 2026-12-01）。「公開後」の残りのうち、ユーザーが決めることはアプリの無いスマホで Gemini の Web 版を開くかだけ
- 2026-11-29 から手元は Windows（以前は WSL）。`~/.cache/photo-prompt-builder/tools/` は Windows 側に無い。手元の落とし穴は KNOWLEDGE.md 2026-11-29
- プリセット・保持文・トグルの文を変えると `samples.test.ts` が落ちる。そのときは見本を作り直す（手順は `docs/sample-images.md`、道具は `~/.cache/photo-prompt-builder/tools/`。KNOWLEDGE.md 2026-10-11）
- 画面を変えるときの点検は `/apps-workflow:look` の B。画面全体を撮るときは `look.mjs shoot --setup ~/.cache/photo-prompt-builder/tools/setup-full.mjs`（お気に入り・最近使った設定を入れて撮る）

## 次セッションで最初にやること

1. 「公開後」の残り（アプリの無いスマホで Gemini の Web 版を開くか）はユーザーが決めることなので、ユーザーが選ぶまで待つ

`TODO.md` の先頭と一致させる。書くのは最初の一手だけで、一覧は `TODO.md` が持つ。
