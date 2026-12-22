const TOKEN_KEY = 'patients_categories.jwt'
const FEED_SESSION_KEY = 'patients_categories.feed_session'

export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY)

export const setToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token)
}

export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY)
}

// Идентификатор сессии гостя для ленты в Redis: создаётся один раз
// и, как JWT, живёт в localStorage; уходит на бэкенд в заголовке X-Session-Id.
export const getFeedSessionId = (): string => {
  let id = localStorage.getItem(FEED_SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(FEED_SESSION_KEY, id)
  }
  return id
}
