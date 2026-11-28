import { useMemo, useRef, useState } from 'react'
import { ConditionPanel } from './components/ConditionPanel'
import { FavoriteList, type FavoriteSaveOutcome } from './components/FavoriteList'
import { PresetPicker } from './components/PresetPicker'
import { PromptActions } from './components/PromptActions'
import { PromptView } from './components/PromptView'
import { RecentList } from './components/RecentList'
import { ShopLinks } from './components/ShopLinks'
import { aiSites } from './data/aiSites'
import { ANALYTICS_NOTICE } from './data/analytics'
import { amazonProducts } from './data/amazonProducts'
import { catalog } from './data/catalog'
import { presetSamples, sampleOriginals } from './data/samples'
import { buildPrompt } from './prompt/buildPrompt'
import { defaultSelection, switchPreset } from './prompt/selection'
import type { ChoiceId, Selection, ToggleId } from './prompt/types'
import {
  addFavorite,
  loadFavorites,
  removeFavorite,
  writeFavorites,
  type FavoriteEntry,
} from './storage/favorites'
import { loadRecent, saveRecent, type RecentEntry } from './storage/recent'

// 起動時に選んでおくプリセット（マスタデータの先頭）。空なら設定の誤りなので起動時に止める
function initialSelection(): Selection {
  const first = catalog.presets[0]
  if (!first) {
    throw new Error('プリセットが 1 つもありません（src/data/presets.ts を確認してください）')
  }
  return defaultSelection(first.id)
}

// アプリのルート。選択状態を 1 か所で持ち、プロンプトは選択から毎回組み立て直す
function App() {
  const [selection, setSelection] = useState<Selection>(initialSelection)
  const prompt = useMemo(() => buildPrompt(selection), [selection])
  const promptRef = useRef<HTMLTextAreaElement>(null)
  const [recent, setRecent] = useState<RecentEntry[]>(() => loadRecent())
  const [favorites, setFavorites] = useState<FavoriteEntry[]>(() => loadFavorites())

  // 今の選択に名前を付けてお気に入りに残す。書き込めなくても画面の一覧には足し、そのことを結果で返す
  function handleSaveFavorite(name: string): FavoriteSaveOutcome {
    const result = addFavorite(favorites, name, selection, new Date().toISOString())
    if (result.kind !== 'added' && result.kind !== 'replaced') return result
    setFavorites(result.entries)
    return { ...result, persisted: writeFavorites(result.entries) }
  }

  // お気に入りを 1 件消す。ブラウザに書き込めたら true
  function handleDeleteFavorite(name: string): boolean {
    const next = removeFavorite(favorites, name)
    setFavorites(next)
    return writeFavorites(next)
  }

  // 「コピー」を押した時点の選択を「最近使った設定」に残す（SPEC.md「保存」。コピーの成否は問わない）
  function rememberSelection() {
    setRecent(saveRecent(recent, selection, new Date().toISOString()))
  }

  // コピーできなかったとき、欄の文字を全選択して手動でコピーできるようにする。選択は成功時と同じく残す
  function handleCopyFailed() {
    promptRef.current?.focus()
    promptRef.current?.select()
    rememberSelection()
  }

  // ラジオの選択を変える
  function handleChoiceChange(choiceId: ChoiceId, optionId: string) {
    setSelection((current) => ({
      ...current,
      choices: { ...current.choices, [choiceId]: optionId },
    }))
  }

  // トグルの ON/OFF を変える
  function handleToggleChange(toggleId: ToggleId, on: boolean) {
    setSelection((current) => ({
      ...current,
      toggleIds: on
        ? [...current.toggleIds.filter((id) => id !== toggleId), toggleId]
        : current.toggleIds.filter((id) => id !== toggleId),
    }))
  }

  return (
    <div className="app">
      <header className="app-header">
        {/* 狭い画面では「の」の後ろだけで折り返す（wbr と CSS の keep-all の組み合わせ） */}
        <h1 className="app-title">
          子ども・家族写真の
          <wbr />
          加工プロンプトメーカー
        </h1>
        <p className="app-lead">
          子どもの写真を AI で加工するための英語のプロンプトを、選ぶだけで組み立てます。
        </p>
      </header>
      <main className="workspace">
        <div className="controls">
          <PresetPicker
            presets={catalog.presets}
            samples={presetSamples}
            originals={sampleOriginals}
            selectedId={selection.presetId}
            onSelect={(presetId) => setSelection((current) => switchPreset(current, presetId))}
          />
          <ConditionPanel
            choices={catalog.choices}
            toggles={catalog.toggles}
            selection={selection}
            onChoiceChange={handleChoiceChange}
            onToggleChange={handleToggleChange}
          />
        </div>
        <div className="output">
          <PromptView prompt={prompt} textareaRef={promptRef} />
          <PromptActions
            prompt={prompt}
            sites={aiSites}
            onCopied={rememberSelection}
            onCopyFailed={handleCopyFailed}
          />
        </div>
        <div className="history">
          <FavoriteList
            entries={favorites}
            catalog={catalog}
            onSave={handleSaveFavorite}
            onRestore={setSelection}
            onDelete={handleDeleteFavorite}
          />
          <RecentList entries={recent} catalog={catalog} onRestore={setSelection} />
        </div>
      </main>
      {/* 使う流れの後ろ、画面のいちばん下に置く（logs/decisions.md 2026-11-29） */}
      <footer className="app-footer">
        <ShopLinks products={amazonProducts} />
        {/* 開かれた回数を数えていることを知らせる（README と同じ一文） */}
        <p className="app-notice">{ANALYTICS_NOTICE}</p>
      </footer>
    </div>
  )
}

export default App
