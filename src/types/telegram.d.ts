interface TelegramWebAppUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
}

interface TelegramCloudStorage {
  setItem: (key: string, value: string, callback?: (error: Error | null, success?: boolean) => void) => void
  getItem: (key: string, callback: (error: Error | null, value?: string) => void) => void
  removeItem: (key: string, callback?: (error: Error | null, success?: boolean) => void) => void
}

interface TelegramWebApp {
  initData: string
  initDataUnsafe?: {
    user?: TelegramWebAppUser
  }
  version?: string
  colorScheme?: 'light' | 'dark'
  CloudStorage?: TelegramCloudStorage
  isVersionAtLeast?: (version: string) => boolean
  ready: () => void
  expand: () => void
  close?: () => void
  HapticFeedback?: {
    impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void
  }
}

interface Window {
  Telegram?: {
    WebApp?: TelegramWebApp
  }
}
