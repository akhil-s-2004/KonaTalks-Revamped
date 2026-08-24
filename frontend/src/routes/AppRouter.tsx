import React from 'react'
import { BrowserRouter as Router} from 'react-router'
import AppRoutes from './AppRoutes'

const AppRouter = () => {
  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}

export default AppRouter
