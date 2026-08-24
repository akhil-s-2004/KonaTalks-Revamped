import React from 'react'
import { Routes, Route } from 'react-router' 
import PublicLayout from '../layouts/PublicLayout'
import LandingPage from '../pages/Public/LandingPage'

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicLayout /> }>
        <Route path="/" element={<LandingPage /> } />
      </Route>
    </Routes>
  )
}

export default AppRoutes
