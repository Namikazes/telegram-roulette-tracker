import { useEffect, useRef, useState } from 'react'
import { ColorStats } from '../../components/ColorStats/ColorStats'
import { History } from '../../components/History/History'
import { NumberGrid } from '../../components/NumberGrid/NumberGrid'
import { Stats } from '../../components/Stats/Stats'
import { loadPicks, savePicks } from '../../services/storage/picksStorage'
import { hapticTick, initTelegramApp } from '../../services/telegram/telegram'
import styles from '../../App.module.scss'

// Telegram's in-app WebView occasionally fires two click events for a single tap.
const DUPLICATE_TAP_WINDOW_MS = 400

export const TrackerPage = () => {
  const [picks, setPicks] = useState<number[]>([])
  const [ready, setReady] = useState(false)
  const lastPickRef = useRef<{ n: number; t: number } | null>(null)

  useEffect(() => {
    initTelegramApp()
    loadPicks().then((loaded) => {
      setPicks(loaded)
      setReady(true)
    })
  }, [])

  const handlePick = (n: number) => {
    const now = Date.now()
    const last = lastPickRef.current
    if (last && last.n === n && now - last.t < DUPLICATE_TAP_WINDOW_MS) return
    lastPickRef.current = { n, t: now }

    hapticTick()
    setPicks((prev) => {
      const next = [...prev, n]
      savePicks(next)
      return next
    })
  }

  const handleRemovePick = (index: number) => {
    setPicks((prev) => {
      const next = prev.filter((_, i) => i !== index)
      savePicks(next)
      return next
    })
  }

  const handleReset = () => {
    if (!confirm('Скинути всю історію та статистику?')) return
    setPicks([])
    savePicks([])
  }

  if (!ready) return null

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Трекер чисел</h1>
        <button type="button" className={styles.resetBtn} onClick={handleReset}>
          Скинути
        </button>
      </header>

      <section className={styles.section}>
        <NumberGrid onPick={handlePick} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Історія ({picks.length})</h2>
        <History picks={picks} onRemove={handleRemovePick} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Статистика ({picks.length} всього)</h2>
        <Stats picks={picks} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Кольори</h2>
        <ColorStats picks={picks} />
      </section>
    </div>
  )
}
