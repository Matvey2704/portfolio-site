import { useState } from 'react'
import { RoadmapModal } from '../../ui/RoadmapModal/RoadmapModal'
import { ProjectModal } from '../../ui/ProjectModal/ProjectModal'
import { Container } from '../../ui/Container/Container'
import { SectionHeading } from '../../ui/SectionHeading/SectionHeading'
import { Card } from '../../ui/Card/Card'
import { Button } from '../../ui/Button/Button'
import { Reveal } from '../../common/Reveal/Reveal'
import { Carousel } from '../../common/Carousel/Carousel'
import { useLanguage } from '../../../i18n/useLanguage'
import { projects, type Project } from '../../../data/projects'
import styles from './ProjectsSection.module.scss'

export function ProjectsSection() {
  const { t } = useLanguage()
  const [roadmapOpen, setRoadmapOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projects" className={styles.section}>
      <Container>
        <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} desc={t.projects.desc} />
        <Carousel ariaLabel={t.projects.carouselAria}>
          {projects.map((project, index) => {
            const text = t.projects.items[project.id]
            return (
              <Reveal key={project.id} direction="up" delay={(index % 4) * 90}>
                <Card className={styles.card}>
                  <div className={styles.kind}>{text.kind}</div>
                  <h3 className={styles.title}>{text.title}</h3>
                  <div className={styles.desc}>{text.desc}</div>
                  <div className={styles.tags}>
                    {project.tags.slice(0, 5).map((tag) => <span key={tag} className={styles.tag}>{tag}</span>)}
                  </div>
                  <div className={styles.actions}>
                    <Button onClick={() => setSelectedProject(project)}>{t.projects.details}</Button>
                    {project.demo && <Button href={project.demo} target="_blank" variant="ghost">{t.projects.demoLabel}</Button>}
                  </div>
                  <div className={styles.note}>{text.note}</div>
                </Card>
              </Reveal>
            )
          })}
        </Carousel>
        <div className={styles.plans}>
          <p>{t.projects.plansDescription}</p>
          <Button onClick={() => setRoadmapOpen(true)} variant="ghost">{t.projects.plansButton}</Button>
        </div>
      </Container>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <RoadmapModal open={roadmapOpen} onClose={() => setRoadmapOpen(false)} />
    </section>
  )
}
