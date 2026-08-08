export type BlackjackAction = 'H' | 'S' | 'D' | 'SP'

export interface BlackjackRow {
  label: string
  actions: BlackjackAction[]
}

// Columns: dealer's up-card 2,3,4,5,6,7,8,9,10,A
export const DEALER_CARDS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'A']

export const BLACKJACK_STRATEGY: BlackjackRow[] = [
  { label: '8 і менше', actions: ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'] },
  { label: '9', actions: ['H', 'H', 'H', 'H', 'D', 'H', 'H', 'H', 'H', 'H'] },
  { label: '10', actions: ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'H', 'H', 'H'] },
  { label: '11', actions: ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'H', 'H', 'H'] },
  { label: '12', actions: ['H', 'H', 'H', 'S', 'S', 'H', 'H', 'H', 'H', 'H'] },
  { label: '13', actions: ['H', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'] },
  { label: '14', actions: ['H', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'] },
  { label: '15', actions: ['S', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'] },
  { label: '16', actions: ['S', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'] },
  { label: '17 і більше', actions: ['S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'] },
  { label: 'А-8 і більше', actions: ['S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'] },
  { label: 'А-7', actions: ['S', 'S', 'S', 'D', 'D', 'S', 'S', 'H', 'H', 'H'] },
  { label: 'А-6', actions: ['H', 'H', 'H', 'D', 'D', 'H', 'H', 'H', 'H', 'H'] },
  { label: 'А-5', actions: ['H', 'H', 'H', 'H', 'D', 'H', 'H', 'H', 'H', 'H'] },
  { label: 'А-4', actions: ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'] },
  { label: 'А-3', actions: ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'] },
  { label: 'А-2', actions: ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'] },
  { label: 'А-А', actions: ['SP', 'SP', 'SP', 'SP', 'SP', 'SP', 'SP', 'SP', 'SP', 'H'] },
  { label: '10-10', actions: ['S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'] },
  { label: '9-9', actions: ['S', 'S', 'SP', 'SP', 'SP', 'S', 'SP', 'SP', 'S', 'S'] },
  { label: '8-8', actions: ['SP', 'SP', 'SP', 'SP', 'SP', 'SP', 'SP', 'SP', 'H', 'H'] },
  { label: '7-7', actions: ['H', 'SP', 'SP', 'SP', 'SP', 'SP', 'H', 'H', 'H', 'H'] },
  { label: '6-6', actions: ['H', 'H', 'SP', 'SP', 'SP', 'H', 'H', 'H', 'H', 'H'] },
  { label: '5-5', actions: ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'H', 'H', 'H'] },
  { label: '4-4', actions: ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'] },
  { label: '3-3, 2-2', actions: ['H', 'H', 'H', 'SP', 'SP', 'SP', 'H', 'H', 'H', 'H'] },
]
