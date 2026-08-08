export const getTelegramWebApp = () => window.Telegram?.WebApp

export const getTelegramUserUnsafe = (): TelegramWebAppUser | undefined =>
  getTelegramWebApp()?.initDataUnsafe?.user

export const initTelegramApp = (): void => {
  const tg = getTelegramWebApp()

  if (!tg) return

  tg.ready()
  tg.expand()
}

export const hapticTick = (): void => {
  getTelegramWebApp()?.HapticFeedback?.impactOccurred('light')
}
