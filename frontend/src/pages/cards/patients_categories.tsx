import type { FC } from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import type { AppDispatch, RootState } from '../../app/store/patients_categories'
import { ServiceCard } from '../../entities/service/patients_categories'
import {
  deleteService,
  fetchTiles,
  setCurrentPage,
} from '../../entities/service/model/patients_categories'
import { AgeFilter } from '../../features/filter/patients_categories'
import { setAge } from '../../features/filter/model/patients_categories'
import { Pagination } from '../../features/pagination/patients_categories'
import { ROUTES } from '../../shared/config/patients_categories'

export const TilePage: FC = () => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const age = useSelector((state: RootState) => state.filter.age)
  const { tiles, error, currentPage, totalPages } = useSelector(
    (state: RootState) => state.services,
  )
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated,
  )

  useEffect(() => {
    dispatch(fetchTiles())
  }, [dispatch, currentPage])

  const handleFilter = () => {
    if (currentPage === 1) {
      dispatch(fetchTiles())
    } else {
      // Смена страницы сама перезапустит useEffect выше.
      dispatch(setCurrentPage(1))
    }
  }

  const handlePageChange = (page: number) => {
    window.scrollTo(0, 0)
    dispatch(setCurrentPage(page))
  }

  const handleOpen = (id: number) => navigate(`${ROUTES.FEED}?id=${id}`)

  const handleDelete = (id: number) => {
    dispatch(deleteService(id))
  }

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Каталог расчётов</h1>
        <p className="page-subtitle">Специализированные калькуляторы ИМТ</p>

        <AgeFilter
          age={age}
          onChange={(value) => dispatch(setAge(value))}
          onApply={handleFilter}
        />
      </header>

      <div className="cards-container">
        {error ? <p className="page-error">{error}</p> : null}

        <div className="cards-grid">
          {tiles.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onOpen={handleOpen}
              onDelete={isAuthenticated ? handleDelete : undefined}
            />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  )
}
