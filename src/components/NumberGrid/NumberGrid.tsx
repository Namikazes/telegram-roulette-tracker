import { ALL_NUMBERS, getNumberColor } from '../../data/rouletteColors'
import styles from './NumberGrid.module.scss'

interface NumberGridProps {
  onPick: (n: number) => void
}

export const NumberGrid = ({ onPick }: NumberGridProps) => {
  return (
    <div className={styles.grid}>
      {ALL_NUMBERS.map((n) => (
        <button
          key={n}
          type="button"
          className={`${styles.cell} ${styles[getNumberColor(n)]}`}
          onClick={() => onPick(n)}
        >
          {n}
        </button>
      ))}
    </div>
  )
}
