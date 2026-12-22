import { Container } from '../../ui/Container/Container'
import { SectionHeading } from '../../ui/SectionHeading/SectionHeading'
import { Card } from '../../ui/Card/Card'
import { Chip } from '../../ui/Chip/Chip'
import { useLanguage } from '../../../i18n/useLanguage'
import styles from './SkillsSection.module.scss'

export function SkillsSection() {
  const { t } = useLanguage()

  return (
    <section id="skills" className={styles.section}>
      <Container>
        <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} desc={t.skills.desc} />
        <div className={styles.grid}>
          {t.skills.groups.map((group) => (
            <Card key={group.title} className={styles.group}>
              <h3 className={styles.title}>{group.title}</h3>
              <div className={styles.list}>
                {group.tags.map((tag) => <Chip key={tag}>{tag}</Chip>)}
              </div>
            </Card>
          ))}
        </div>
        <div className={styles.practices}>
          <h3 className={styles.title}>{t.skills.practicesTitle}</h3>
          <ul className={styles.practiceList}>
            {t.skills.practices.map((practice) => <li key={practice}>{practice}</li>)}
          </ul>
        </div>
        <div className={styles.basic}>
          <h3 className={styles.title}>{t.skills.basicTitle}</h3>
          <div className={styles.list}>
            {t.skills.basic.map((tag) => <Chip key={tag}>{tag}</Chip>)}
          </div>
        </div>
      </Container>
    </section>
  )
}
