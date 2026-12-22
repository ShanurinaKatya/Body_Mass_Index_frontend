import type { FC } from 'react'
import { Pagination as BootstrapPagination } from 'react-bootstrap'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end'

const WINDOW = 2

// Окно страниц вокруг текущей: 1 … current-2..current+2 … total.
// Для 100000 услуг (тысячи страниц) все кнопки рисовать нельзя.
const buildPages = (currentPage: number, totalPages: number): PaginationItem[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages: PaginationItem[] = [1]
  const start = Math.max(2, currentPage - WINDOW)
  const end = Math.min(totalPages - 1, currentPage + WINDOW)

  if (start > 2) {
    pages.push('ellipsis-start')
  }
  for (let page = start; page <= end; page++) {
    pages.push(page)
  }
  if (end < totalPages - 1) {
    pages.push('ellipsis-end')
  }
  pages.push(totalPages)

  return pages
}

export const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) {
    return null
  }

  return (
    <BootstrapPagination className="services-pagination">
      <BootstrapPagination.First
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
      />
      <BootstrapPagination.Prev
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      />
      {buildPages(currentPage, totalPages).map((page) =>
        typeof page === 'number' ? (
          <BootstrapPagination.Item
            key={page}
            active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </BootstrapPagination.Item>
        ) : (
          <BootstrapPagination.Ellipsis key={page} disabled />
        ),
      )}
      <BootstrapPagination.Next
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      />
      <BootstrapPagination.Last
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
      />
    </BootstrapPagination>
  )
}
