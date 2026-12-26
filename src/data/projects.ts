export type ProjectId = 'wishly' | 'aquaopt' | 'automation' | 'devspace' | 'sherpa' | 'users' | 'apidebug' | 'review' | 'layout' | 'freelance' | 'leadfinder' | 'gitlab-agent'

export type Project = { id: ProjectId; tags: string[]; demo?: string; code?: string }

export const projects: Project[] = [
  { id: 'wishly', tags: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'PostgreSQL', 'Vercel', 'Render', 'Neon'], demo: 'https://wishly-five-iota.vercel.app/' },
  { id: 'aquaopt', tags: ['CS-Cart', 'PHP', 'MySQL / InnoDB', 'PHP-FPM', 'Linux', 'SmartCaptcha'] },
  { id: 'automation', tags: ['PHP 8', 'Python', 'MySQL', 'Bash', 'Cron', 'GD', 'SSH', 'Codex'] },
  { id: 'devspace', tags: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma 7', 'Tailwind CSS', 'shadcn/ui', 'Vercel'], demo: 'https://dev-space-p9cg.vercel.app/', code: 'https://github.com/Matvey2704/DevSpace' },
  { id: 'leadfinder', tags: ['Python', 'GPT API', 'Maps API', 'Website audit'] },
  { id: 'gitlab-agent', tags: ['GitLab', 'Telegram', 'AI agent'] },
  { id: 'sherpa', tags: ['Codex', 'PHP', 'SQLite', 'Angular', 'TypeScript', 'Docker Compose', 'GitHub Issues / PR'] },
  { id: 'users', tags: ['Vue 3', 'TypeScript', 'Vue Router', 'Pinia', 'Vite', 'SCSS', 'REST API'], demo: 'https://users-dashboard-beryl.vercel.app', code: 'https://github.com/Matvey2704/users-dashboard' },
  { id: 'apidebug', tags: ['React', 'API', 'Debugging'], demo: 'https://react-api-debug-panel.vercel.app', code: 'https://github.com/Matvey2704/react-api-debug-panel' },
  { id: 'review', tags: ['React', 'API', 'Debugging'], demo: 'https://react-review-form-theta.vercel.app', code: 'https://github.com/Matvey2704/react-review-form' },
  { id: 'layout', tags: ['React', 'TypeScript', 'API'], demo: 'https://react-profile-dashboard-psi.vercel.app', code: 'https://github.com/Matvey2704/react-profile-dashboard' },
  { id: 'freelance', tags: ['React', 'TypeScript', '3D UI', 'Animations', 'Vite'], demo: 'https://yuminmatvey.vercel.app' },
]
