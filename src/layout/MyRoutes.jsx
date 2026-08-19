import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../components/pages/Home'
import Catalog from '../components/pages/Catalog'
import TvShow from '../components/pages/TvShow'

const MyRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/catalog' element={<Catalog />} />
      <Route path='/tvshow' element={<TvShow />} />
      <Route path='/tv-show' element={<TvShow />} />

    </Routes>
  )
}

export default MyRoutes
