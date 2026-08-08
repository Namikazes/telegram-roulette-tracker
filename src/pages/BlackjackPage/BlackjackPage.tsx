import { BLACKJACK_STRATEGY, DEALER_CARDS } from '../../data/blackjackStrategy'
import appStyles from '../../App.module.scss'
import styles from './BlackjackPage.module.scss'

const LEGEND: { code: 'H' | 'S' | 'D' | 'SP'; label: string }[] = [
  { code: 'H', label: 'Беремо карту' },
  { code: 'S', label: 'Пасуємо' },
  { code: 'D', label: 'Подвоюємо ставку' },
  { code: 'SP', label: 'Ділимо на 2 руки' },
]

export const BlackjackPage = () => {
  return (
    <div className={appStyles.page}>
      <header className={appStyles.header}>
        <h1 className={appStyles.title}>Базова стратегія</h1>
      </header>

      <div className={styles.legend}>
        {LEGEND.map(({ code, label }) => (
          <div key={code} className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles[code]}`} />
            {label} ({code})
          </div>
        ))}
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.cornerCell}>Карти гравця</th>
              {DEALER_CARDS.map((card) => (
                <th key={card} className={styles.dealerHead}>
                  {card}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BLACKJACK_STRATEGY.map(({ label, actions }) => (
              <tr key={label}>
                <td className={styles.rowLabel}>{label}</td>
                {actions.map((action, i) => (
                  <td key={i} className={`${styles.cell} ${styles[action]}`}>
                    {action}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
