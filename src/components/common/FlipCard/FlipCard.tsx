import { useState, type ReactNode } from 'react'
import { useLanguage } from '../../../i18n/useLanguage'
import styles from './FlipCard.module.scss'

interface FlipCardProps {
  front: ReactNode
  back: ReactNode
  className?: string
}

export function FlipCard({ front, back, className = '' }: FlipCardProps) {
  const { t } = useLanguage()
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className={`${styles.scene} ${className}`}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('a')) return
        setFlipped((value) => !value)
      }}
    >
      <div className={`${styles.card} ${flipped ? styles.flipped : ''}`}>
        <div className={`${styles.face} ${styles.front}`} inert={flipped}>{front}</div>
        <div className={`${styles.face} ${styles.back}`} inert={!flipped}>{back}</div>
      </div>

      <button
        type="button"
        className={styles.hint}
        aria-label={t.flip.aria}
        aria-pressed={flipped}
      >
        <span className={styles.hintIcon} aria-hidden="true">⟳</span>
        {flipped ? t.flip.back : t.flip.hint}
      </button>
    </div>
  )
}