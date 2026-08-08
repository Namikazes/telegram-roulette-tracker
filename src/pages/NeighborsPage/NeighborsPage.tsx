import { getNumberColor, type RouletteColor } from '../../data/rouletteColors'
import { ROULETTE_NEIGHBORS } from '../../data/rouletteNeighbors'
import appStyles from '../../App.module.scss'
import styles from './NeighborsPage.module.scss'

const getKeyColor = (key: string): RouletteColor => {
  if (key === '00') return 'green'
  return getNumberColor(Number(key))
}

export const NeighborsPage = () => {
  return (
    <div className={appStyles.page}>
      <header className={appStyles.header}>
        <h1 className={appStyles.title}>Сусідні числа</h1>
      </header>

      <p className={styles.hint}>
        Для кожного числа — сусідні номери на колесі рулетки, які часто ставлять разом.
      </p>

      <section className={appStyles.section}>
        {ROULETTE_NEIGHBORS.map(({ key, neighbors }) => (
          <div key={key} className={styles.row}>
            <div className={`${styles.key} ${styles[getKeyColor(key)]}`}>{key}</div>
            <div className={styles.neighbors}>
              {neighbors.map((n, i) => (
                <span key={i} className={`${styles.chip} ${styles[getKeyColor(n)]}`}>
                  {n}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
