import type { Page } from '../../types/page'
import styles from './BottomNav.module.scss'

interface BottomNavProps {
  active: Page
  onChange: (page: Page) => void
}

const ITEMS: { page: Page; icon: string; label: string }[] = [
  { page: 'tracker', icon: '🎯', label: 'Трекер' },
  // { page: 'neighbors', icon: '🎡', label: 'Сусіди' },
  { page: 'blackjack', icon: '🃏', label: 'Блекджек' },
]

export const BottomNav = ({ active, onChange }: BottomNavProps) => {
  return (
    <nav className={styles.nav}>
      {ITEMS.map(({ page, icon, label }) => (
        <button
          key={page}
          type="button"
          className={`${styles.item} ${active === page ? styles.active : ''}`}
          onClick={() => onChange(page)}
        >
          <span className={styles.icon}>{icon}</span>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}
