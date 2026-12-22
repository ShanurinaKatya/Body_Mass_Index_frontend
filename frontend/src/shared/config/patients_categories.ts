export const ROUTES = {
  FEED: '/feed',
  TILE: '/cards',
  ADD: '/add',
  LOGIN: '/login',
} as const

// Как в лабораторной работе №1: 100 — показать все услуги,
// 0–99 — строгое совпадение возраста.
export const MAX_AGE = 100

// Размер страницы плитки (кратно числу колонок сетки: 1, 2 и 3).
export const TILES_PER_PAGE = 12
