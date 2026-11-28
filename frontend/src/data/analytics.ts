// 開かれた回数を数える GoatCounter の設定（ops の収益化の会話の 2026-11-29 の決定。TODO.md の W6 でユーザーが登録）
// 数えた結果の画面：https://omoide-prompt.goatcounter.com
// 出典：GoatCounter の文書 https://www.goatcounter.com/help/start と https://www.goatcounter.com/help/countjs-versions （2026-11-29 に確認）
// 命令（count.js）は版を固定した v5 を使い、照合の値（integrity）を付ける。書き換えられた命令はブラウザが実行しない。
// 版を上げるときは、上の文書の表から住所と照合の値を両方写す

export type GoatCounterConfig = {
  endpoint: string // 数えた 1 件を送る先
  scriptSrc: string // 数える命令の住所
  integrity: string // 命令の照合の値（SRI）
}

export const goatCounter: GoatCounterConfig = {
  endpoint: 'https://omoide-prompt.goatcounter.com/count',
  scriptSrc: 'https://gc.zgo.at/count.v5.js',
  integrity: 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ',
}

// 画面と README に出す一文
export const ANALYTICS_NOTICE = '開かれた回数を数えています（Cookie なし）'
