import type { GoatCounterConfig } from '../data/analytics'

// GoatCounter の命令を 1 回だけページに足す。命令は読み込まれるとページが開かれたことを 1 件送る。
// 命令が送るのはページの住所・題名・前にいたページ・画面の幅など（KNOWLEDGE.md 2026-11-29）で、選んだスタイルやプロンプトは送らない。
// 手元（localhost）は GoatCounter の命令が自分で数えない。公開用に作ったときだけ呼ぶ（main.tsx）
export function loadGoatCounter(doc: Document, config: GoatCounterConfig): HTMLScriptElement {
  const existing = doc.querySelector<HTMLScriptElement>('script[data-goatcounter]')
  if (existing) return existing

  const script = doc.createElement('script')
  script.dataset.goatcounter = config.endpoint
  script.async = true
  script.src = config.scriptSrc
  script.integrity = config.integrity
  script.crossOrigin = 'anonymous'
  // 広告を止める機能などで読み込めなくても、画面の動きには関わらないので知らせるだけにする
  script.addEventListener('error', () => {
    console.warn('開かれた回数を数える命令（GoatCounter）を読み込めませんでした')
  })
  doc.head.appendChild(script)
  return script
}
