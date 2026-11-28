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
| 毎回守る手順・環境の注意 | `CLAUDE.md`（短く）か `.claude/rules/` |

この型は 2026-09-04 に「現在地のみ」へ改めた。以前の型（決定事項・申し送り・過去の失敗まで持つ）は、
あるアプリで 23 行が 1 か月で 397 行になり、読むだけでコンテキストを食っていた。

## 進捗

```
進捗（TODO.md より自動集計・2026-11-29） / Progress from TODO.md

                     完了率  残り/全体  フェーズ   (done %, open/total, phase)
████████████████████  100%     0 / 3     フェーズ0：立ち上げ（2026-09-06、apps 直下のセッションで実施）
████████████████████  100%     0 / 2     フェーズ1：設計の確認
████████████████████  100%     0 / 10    フェーズ2：MVP 実装
████████████████████  100%     0 / 10    フェーズ2.5：触ってみた意見の反映（2026-10-03）
████████████████████  100%     0 / 2     フェーズ2.6：見た目の方向（2026-10-10。apps 全体のデザイン改善の試行。進め方は `~/workspace/ops/docs/2026-10-10-apps-デザイン改善の進め方.md` 5 節と 8 節）
████████████████████  100%     0 / 4     フェーズ3：公開
████████████████████  100%     0 / 31    合計 / Total
公開まで残り 0 件（上から「フェーズ3：公開」の節まで） / 0 open until release
回答待ち：4 件（回答済み 24 件） / Waiting: 4 open, 24 answered
保留（合計に含めない）：2 件（済み 0 件） / On hold (not in total): 2 open, 0 done
公開後（合計に含めない）：4 件（済み 6 件） / After release (not in total): 4 open, 6 done

前回の区切り（2026-11-29）から：完了 +0 件、タスクの数 +0 件 / Since last checkpoint (2026-11-29): done +0, tasks +0
```

## 現在地

- フェーズ：公開まで完了。https://n-yoshida-dev.github.io/photo-prompt-builder/ （リポジトリは Public。main に入るたびに `pages.yml` が公開し直す）。ここからは TODO.md「公開後」
- 公開版の iPhone での確かめは 2026-10-18 に済んだ（ChatGPT のアプリが開きプロンプトが全文入る、2 列のスタイル。ユーザーの「1, 3はOK」）
- スマホの 2 列のスタイルで下のカードがずれる件は、今のままにすると決めた（ユーザーの「Aで」。`logs/decisions.md` 2026-10-19）
- 見た目の確認待ち 2 件（W1・W2）は 2026-11-29 に今のままで閉じた（`logs/decisions.md` 2026-11-29）
- 子どもの写真の試しは済んだ（ChatGPT「問題なかった」、Gemini「画像編集もできた。」）。宣伝してよい状態
- Gemini の開くボタンは `/app/download/mobile`（PR #52 で公開。iPhone ではアプリ、PC では今までと同じ `/app`。KNOWLEDGE.md 2026-10-20）。公開版のボタンで iPhone のアプリが開くのは、ユーザーが 2026-10-20 に確かめた
- X（SNS）の宣伝文の案は 2026-10-20 に会話で渡した（リポジトリには置いていない）
- ドメインは買わず、GitHub Pages のままにすると決めた（`logs/decisions.md` 2026-10-29。10-24 の omoide-prompt.com の決定を置き換え）。専用ドメインへの移行と AdSense は TODO.md「保留」H1・H2。
  X の宣伝は今の住所でしてよい
- 「出典：Claude の自作」の行は `fix/remove-claude-credit` で外した。手元のコミットだけで、push と PR は本人の OK のあと（TODO.md の W7。依頼した ops の会話の決まり）
- Amazon の商品 3 つ・置き場所・リポジトリの説明文・開かれた回数を数える GoatCounter の案は、2026-11-29 にまとめて 1 枚の案の画面で渡した。答え待ちは TODO.md「確認待ち（本人）」
- 「公開後」の残りのうち、ユーザーが決めることはアプリの無いスマホで Gemini の Web 版を開くか・ライセンス
- 2026-11-29 から手元は Windows（以前は WSL）。`~/.cache/photo-prompt-builder/tools/` は Windows 側に無い。手元の落とし穴は KNOWLEDGE.md 2026-11-29
- プリセット・保持文・トグルの文を変えると `samples.test.ts` が落ちる。そのときは見本を作り直す（手順は `docs/sample-images.md`、道具は `~/.cache/photo-prompt-builder/tools/`。KNOWLEDGE.md 2026-10-11）
- 画面を変えるときの点検は `/apps-workflow:look` の B。画面全体を撮るときは `look.mjs shoot --setup ~/.cache/photo-prompt-builder/tools/setup-full.mjs`（お気に入り・最近使った設定を入れて撮る）

## 次セッションで最初にやること

1. 確認待ちの W4（Amazon の候補と置き場所）に答えが来ていれば、「今の GitHub Pages のまま、Amazon アソシエイトのリンクを画面に置く」を `feat/amazon-links` で進める
   （商品の番号と置き場所の案は KNOWLEDGE.md 2026-11-29。文字のリンクだけ。画面を変えるので `apps-workflow:look` の B を通す）。W5 は答えが来たら `gh repo edit` で入れるだけ

`TODO.md` の先頭と一致させる。書くのは最初の一手だけで、一覧は `TODO.md` が持つ。
