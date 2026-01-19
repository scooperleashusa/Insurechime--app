import React from 'react'
import './Card.css'

interface CardProps {
  title?: string
  subtitle?: string
  actions?: React.ReactNode
  footer?: React.ReactNode
  className?: string
  children: React.ReactNode
  onClick?: () => void
  hoverable?: boolean
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  actions,
  footer,
  className = '',
  children,
  onClick,
  hoverable = false,
}) => {
  const classNames = ['card', hoverable && 'card-hoverable', onClick && 'card-clickable', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classNames} onClick={onClick}>
      {(title || subtitle || actions) && (
        <div className="card-header">
          <div className="card-header-content">
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  )
}

export default Card
