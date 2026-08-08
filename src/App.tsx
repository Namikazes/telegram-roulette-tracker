import { useState } from 'react'
import { BottomNav } from './components/BottomNav/BottomNav'
import { BlackjackPage } from './pages/BlackjackPage/BlackjackPage'
import { TrackerPage } from './pages/TrackerPage/TrackerPage'
import type { Page } from './types/page'
import styles from './App.module.scss'

function App() {
  const [page, setPage] = useState<Page>('tracker')

  return (
    <div className={styles.app}>
      {page === 'tracker' && <TrackerPage />}
      {/* {page === 'neighbors' && <NeighborsPage />} */}
      {page === 'blackjack' && <BlackjackPage />}
      <BottomNav active={page} onChange={setPage} />
    </div>
  )
}

export default App
