import { useState } from 'react'
import { Button, Flex, Span, Text } from '@nexpy/design-system'
import styles from './Projetos.module.css'
import ProjectCardDetails, {
  type ProjectStatus,
} from '@/components/Project_Card_Details/Project_Card_Details'

type ProjectFilter = 'Todos' | ProjectStatus

type Project = {
  id: string
  title: string
  languages: string
  description: string
  imageUrl: string
  link: string
  repository_Link: string
  status: ProjectStatus[]
  ano: string
}

const filters: { label: string; value: ProjectFilter }[] = [
  { label: 'Todos', value: 'Todos' },
  { label: 'Front-end', value: 'Frontend' },
  { label: 'Backend', value: 'Backend' },
  { label: 'APIs', value: 'API' },
]

const projects: Project[] = [
  {
    id: 'unibus-frontend-1',
    title: 'UniBus',
    languages: 'Next.js • TypeScript • MySQL',
    description:
      'Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.',
    imageUrl: '/images/projeto_unibus.jpeg',
    link: 'https://vercel.com/luan-schwartz-s-projects/unibus-frontend',
    repository_Link: 'https://github.com/LuanSchwartz/luan-schwartz-portfolio',
    status: ['Frontend'],
    ano: '2023',
  },
  {
    id: 'unibus-frontend-2',
    title: 'UniBus',
    languages: 'Next.js • TypeScript • MySQL',
    description:
      'Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.',
    imageUrl: '/images/projeto_unibus.jpeg',
    link: 'https://vercel.com/luan-schwartz-s-projects/unibus-frontend',
    repository_Link: 'https://github.com/LuanSchwartz/luan-schwartz-portfolio',
    status: ['Frontend'],
    ano: '2023',
  },
  {
    id: 'unibus-api',
    title: 'UniBus',
    languages: 'Next.js • TypeScript • MySQL',
    description:
      'Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.',
    imageUrl: '/images/projeto_unibus.jpeg',
    link: 'https://vercel.com/luan-schwartz-s-projects/unibus-frontend',
    repository_Link: 'https://github.com/LuanSchwartz/luan-schwartz-portfolio',
    status: ['API'],
    ano: '2023',
  },
  {
    id: 'unibus-backend',
    title: 'UniBus',
    languages: 'Next.js • TypeScript • MySQL',
    description:
      'Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.',
    imageUrl: '/images/projeto_unibus.jpeg',
    link: 'https://vercel.com/luan-schwartz-s-projects/unibus-frontend',
    repository_Link: 'https://github.com/LuanSchwartz/luan-schwartz-portfolio',
    status: ['Backend'],
    ano: '2023',
  },
]

export default function Projetos() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('Todos')
  const visibleProjects =
    activeFilter === 'Todos'
      ? projects
      : projects.filter(project => project.status.includes(activeFilter))

  return (
    <Flex className={styles.pageEnter} p='6.4rem 3.2rem' m='0 7.4rem' direction='column'>
      <Flex direction='column'>
        <Flex direction='column' gap='0.4rem'>
          <Text
            fontSize='2.6rem !important'
            lineHeight='3.2rem !important'
            letterSpacing='-0.025rem !important'
            fontWeight='700'
            color='InverseSurface'
          >
            <Span
              fontSize='2rem !important'
              lineHeight='2.8rem !important'
              letterSpacing='0rem !important'
              fontWeight='600'
              color='Secondary'
              fontFamily='Inter, sans-serif'
            >
              /{' '}
            </Span>
            Projetos
          </Text>
          <Flex alignItems='center' justifyContent='space-between' gap='1.6rem'>
            <Text
              fontSize='1.4rem !important'
              lineHeight='2rem !important'
              letterSpacing='0rem !important'
              fontWeight='400'
              color='DarkSurface'
            >
              Sistemas web, APIs e plataformas desenvolvidas com foco em código limpo e
              escalabilidade.
            </Text>

            <Flex
              alignItems='center'
              justifyContent='flex-end'
              gap='0.8rem'
              role='group'
              aria-label='Filtrar projetos'
            >
              {filters.map(filter => {
                const isActive = activeFilter === filter.value

                return (
                  <Button
                    key={filter.value}
                    className={styles.filterButton}
                    type='button'
                    variant='ghost'
                    bg={isActive ? 'PrimaryContainer' : 'SurfaceContainerLow'}
                    border='1px solid'
                    borderColor={isActive ? 'PrimaryContainer' : 'SurfaceVariant'}
                    borderRadius='5rem'
                    p='0.8rem 1.4rem !important'
                    color={isActive ? 'InverseSurface' : 'DarkSurface'}
                    fontSize='1.3rem !important'
                    fontWeight='500'
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.value)}
                  >
                    {filter.label}
                  </Button>
                )
              })}
            </Flex>
          </Flex>
        </Flex>

        <div className={styles.projectGrid}>
          {visibleProjects.length ? (
            visibleProjects.map(project => (
              <ProjectCardDetails key={project.id} {...project} />
            ))
          ) : (
            <div className={styles.emptyState} role='status'>
              Novos projetos serão adicionados em breve.
            </div>
          )}
        </div>
      </Flex>
    </Flex>
  )
}
