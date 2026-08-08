import { useMemo } from 'react'
import { getNumberColor } from '../../data/rouletteColors'
import styles from './Stats.module.scss'

interface StatsProps {
  picks: number[]
}

export const Stats = ({ picks }: StatsProps) => {
  const counted = useMemo(() => {
    const counts = new Map<number, number>()
    for (const n of picks) {
      counts.set(n, (counts.get(n) ?? 0) + 1)
    }
    return Array.from(counts.entries())
      .map(([number, count]) => ({ number, count }))
      .sort((a, b) => b.count - a.count || a.number - b.number)
  }, [picks])

  if (counted.length === 0) {
    return <p className={styles.empty}>Ще немає жодного вибору</p>
  }

  const maxCount = counted[0].count

  return (
    <div className={styles.wrapper}>
      <div className={styles.list}>
        {counted.map(({ number, count }) => (
          <div
            key={number}
            className={`${styles.row} ${count === maxCount ? styles.top : ''}`}
          >
            <div className={`${styles.badge} ${styles[getNumberColor(number)]}`}>{number}</div>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{ width: `${(count / maxCount) * 100}%` }}
              />
            </div>
            <span className={styles.count}>{count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
