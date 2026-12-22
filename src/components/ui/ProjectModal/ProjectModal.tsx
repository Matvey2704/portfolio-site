import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '../../../data/projects'
import { useLanguage } from '../../../i18n/useLanguage'
import { Button } from '../Button/Button'
import styles from './ProjectModal.module.scss'

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t } = useLanguage()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!project || !dialog) return
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [project])

  if (!project) return null
  const text = t.projects.items[project.id]

  return createPortal(
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
      }}
    >
      <button type="button" className={styles.close} onClick={onClose} aria-label={t.common.close}>×</button>
      <p className={styles.kind}>{text.kind}</p>
      <h2 id="project-title" className={styles.title}>{text.title}</h2>
      <section className={styles.block}>
        <h3>{t.projects.taskLabel}</h3>
        <p>{text.task}</p>
      </section>
      <section className={styles.block}>
        <h3>{t.projects.contributionLabel}</h3>
        <ul>{text.contribution.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className={styles.result}>
        <h3>{t.projects.resultLabel}</h3>
        <p>{text.result}</p>
      </section>
      <section className={styles.block}>
        <h3>{t.projects.stackLabel}</h3>
        <div className={styles.tags}>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </section>
      {(project.demo || project.code) && (
        <div className={styles.actions}>
          {project.demo && <Button href={project.demo} target="_blank">{t.projects.demoLabel}</Button>}
          {project.code && <Button href={project.code} target="_blank" variant="ghost">{t.projects.codeLabel}</Button>}
        </div>
      )}
      <p className={styles.note}>{text.note}</p>
    </dialog>,
    document.body,
  )
}
