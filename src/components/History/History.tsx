import { getNumberColor } from '../../data/rouletteColors'
import styles from './History.module.scss'

interface HistoryProps {
  picks: number[]
  onRemove: (index: number) => void
}

export const History = ({ picks, onRemove }: HistoryProps) => {
  if (picks.length === 0) {
    return <p className={styles.empty}>Історія порожня</p>
  }

  const recent = picks.map((n, index) => ({ n, index })).reverse()

  return (
    <div className={styles.list}>
      {recent.map(({ n, index }) => (
        <button
          key={index}
          type="button"
          className={`${styles.chip} ${styles[getNumberColor(n)]}`}
          onClick={() => onRemove(index)}
          aria-label={`Видалити запис ${n}`}
        >
          {n}
          <span className={styles.removeMark}>×</span>
        </button>
      ))}
    </div>
  )
}
