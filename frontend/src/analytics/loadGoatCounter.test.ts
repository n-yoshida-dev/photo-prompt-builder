import { afterEach, describe, expect, it } from 'vitest'
import { goatCounter } from '../data/analytics'
import { loadGoatCounter } from './loadGoatCounter'

describe('loadGoatCounter', () => {
  afterEach(() => {
    document.head.querySelectorAll('script[data-goatcounter]').forEach((s) => s.remove())
  })

  it('送り先・版を固定した住所・照合の値を付けた命令を head に 1 つ足す', () => {
    const script = loadGoatCounter(document, goatCounter)
    expect(script.parentElement).toBe(document.head)
    expect(script.dataset.goatcounter).toBe('https://omoide-prompt.goatcounter.com/count')
    expect(script.src).toBe('https://gc.zgo.at/count.v5.js')
    expect(script.integrity).toMatch(/^sha384-/)
    expect(script.crossOrigin).toBe('anonymous')
    expect(script.async).toBe(true)
  })

  it('2 回呼んでも命令は 1 つだけ（1 回の訪問を 2 件に数えない）', () => {
    const first = loadGoatCounter(document, goatCounter)
    const second = loadGoatCounter(document, goatCounter)
    expect(second).toBe(first)
    expect(document.head.querySelectorAll('script[data-goatcounter]')).toHaveLength(1)
  })
})
