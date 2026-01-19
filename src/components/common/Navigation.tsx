import React from 'react'
import { NavLink } from 'react-router-dom'
import { ROUTE_CONFIG } from '@config/routes.config'
import './Navigation.css'

interface NavigationProps {
  vertical?: boolean
}

const Navigation: React.FC<NavigationProps> = ({ vertical = false }) => {
  const navItems = Object.values(ROUTE_CONFIG).filter(route => route.requiresAuth && route.icon)

  return (
    <nav className={`navigation ${vertical ? 'navigation-vertical' : 'navigation-horizontal'}`}>
      {navItems.map(item => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `nav-item ${isActive ? 'nav-item-active' : ''}`
          }
        >
          {item.icon && <span className="nav-icon">{item.icon}</span>}
          <span className="nav-text">{item.title}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default Navigation
