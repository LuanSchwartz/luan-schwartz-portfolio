import { Box, Button, Flex, Span, Text } from '@nexpy/design-system'
import { customTheme } from '@/theme/theme'
import styles from './Home.module.css'
import LanguageCard from '@/components/Language_Card/Language_Card'
import ProjectCard from '@/components/Project_Card/Project_Card'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter()

  return (
    <>
      <Flex p='6.4rem 3.2rem' m='0 7.4rem' gap='6.4rem' direction='column'>
        <Flex className={styles.heroLayout}>
          <Flex
            direction='column'
            gap='2.4rem'
            className={`${styles.fadeUp} ${styles.heroContent}`}
          >
            <Flex gap='0.8rem' direction='column'>
              <Box
                bg='SurfaceContainerLow'
                p='0.4rem 1.2rem'
                border='1px solid'
                style={{
                  borderColor: `color-mix(in srgb, ${customTheme.colors.Secondary} 30%, transparent)`,
                }}
                borderRadius='5rem'
                alignSelf='start'
                gap='0.8rem'
              >
                <Span
                  fontSize='1.3rem'
                  lineHeight='2rem'
                  letterSpacing='0rem'
                  fontWeight='500'
                  color='Secondary'
                >
                  ~/dev
                </Span>
                <Span
                  fontSize='1.3rem'
                  lineHeight='2rem'
                  letterSpacing='0rem'
                  fontWeight='500'
                  color='SyntaxViolet'
                >
                  $
                </Span>
                <Span
                  fontSize='1.4rem'
                  lineHeight='2rem'
                  letterSpacing='0rem'
                  fontWeight='400'
                  color='InverseSurface'
                >
                  Olá, eu sou
                </Span>
              </Box>
              <Text
                fontSize='4.2rem !important'
                lineHeight='3.8rem !important'
                letterSpacing='-0.05rem !important'
                fontWeight='700'
                color='InverseSurface'
              >
                Luan{' '}
                <Span
                  fontSize='4.2rem !important'
                  lineHeight='3.8rem !important'
                  letterSpacing='-0.05rem !important'
                  fontWeight='700'
                  color='Secondary'
                >
                  Schwartz
                </Span>
              </Text>
              <Text
                fontSize='2rem !important'
                lineHeight='2.8rem !important'
                letterSpacing='0rem !important'
                fontWeight='600'
                color='InverseSurface'
                className={styles.heroDescription}
              >
                Desenvolvedor Full Stack focado em arquitetura web escalável e produtos
                digitais de alta performance.
              </Text>
            </Flex>
            <Text
              fontSize='1.4rem !important'
              lineHeight='2rem'
              letterSpacing='0rem'
              fontWeight='400'
              color='DarkSurface'
            >
              Transformo requisitos complexos em aplicações confiáveis, <br /> unindo
              interfaces minimalistas com APIs bem estruturadas, <br /> código limpo e
              atenção rigorosa à experiência do usuário.
            </Text>
            <Flex gap='0.8rem'>
              <Button
                onClick={() => router.push('/projetos')}
                bg='PrimaryContainer'
                p='1.2rem 2.4rem !important'
                borderRadius='5rem'
                justifyContent='center'
                alignItems='center'
                cursor='pointer'
                display='inline-flex'
                className={styles.primaryButton}
              >
                Ver meus projetos
                <svg
                  aria-hidden='true'
                  className={styles.primaryIcon}
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M5 12h14' />
                  <path d='m12 5 7 7-7 7' />
                </svg>
              </Button>
              <Button
                onClick={() => router.push('/contato')}
                bg='SurfaceContainerLow'
                p='1.2rem 2.4rem !important'
                borderRadius='5rem'
                border='1px solid'
                borderColor='SurfaceVariant'
                justifyContent='center'
                alignItems='center'
                cursor='pointer'
                display='inline-flex'
                className={styles.secondaryButton}
              >
                <svg
                  aria-hidden='true'
                  className={styles.secondaryIcon}
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <rect x='3' y='5' width='18' height='14' rx='2' />
                  <path d='m3 7 9 6 9-6' />
                </svg>
                Entre em contato
              </Button>
            </Flex>
          </Flex>
          <Flex className={styles.heroVisual}>
            <div className={styles.heroVisualInner}>
              <img
                src='/images/banner_notebook_futurista.jpeg'
                alt='Notebook futurista com código na tela e iluminação azul'
                className={styles.heroImage}
              />

              <div className={`${styles.floatingChip} ${styles.telemetryChip}`}>
                <svg
                  aria-hidden='true'
                  className={styles.terminalIcon}
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='m4 17 5-5-5-5' />
                  <path d='M12 19h8' />
                </svg>
                <span className={styles.chipLabel}>
                  Build <span className={styles.successText}>• Passing</span>
                </span>
              </div>

              <div
                className={`${styles.floatingChip} ${styles.availabilityChip}`}
                role='status'
              >
                <span className={styles.statusDot} aria-hidden='true' />
                <span className={styles.chipLabel}>Disponível para projetos</span>
              </div>
            </div>
          </Flex>
        </Flex>
        <div className={styles.languageGrid}>
          <LanguageCard title='React' icon='/images/react-icon.png' />
          <LanguageCard title='Next.js' icon='/images/nextjs-icon.png' />
          <LanguageCard title='TypeScript' icon='/images/typescript-icon.png' />
          <LanguageCard title='JavaScript' icon='/images/javascript-icon.png' />
          <LanguageCard title='Node.js' icon='/images/node-icon.png' />
          <LanguageCard title='Java.js' icon='/images/java-icon.png' />
          <LanguageCard title='Mysql' icon='/images/mysql-icon.png' />
          <LanguageCard title='Git' icon='/images/git-icon.png' />
          <LanguageCard title='HTML' icon='/images/html-icon.png' />
          <LanguageCard title='CSS ' icon='/images/css-icon.png' />
        </div>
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
                font-height='2.8rem !important'
                letterSpacing='0rem !important'
                fontWeight='600'
                color='Secondary'
                fontFamily='Inter, sans-serif'
              >
                /{' '}
              </Span>
              Meus Projetos
            </Text>
            <Text
              fontSize='1.4rem !important'
              lineHeight='2rem !important'
              letterSpacing='0rem !important'
              fontWeight='400'
              color='DarkSurface'
            >
              Alguns dos meus trabalhos e sistemas desenvolvidos recentemente.
            </Text>
          </Flex>
          <div className={styles.projectGrid}>
            <ProjectCard
              title='UniBus'
              languages='Next.js • TypeScript • MySQL'
              description='Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.'
              imageUrl='/images/projeto_unibus.jpeg'
              link='https://vercel.com/luan-schwartz-s-projects/unibus-frontend'
            />
            <ProjectCard
              title='UniBus'
              languages='Next.js • TypeScript • MySQL'
              description='Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.'
              imageUrl='/images/projeto_unibus.jpeg'
              link='https://vercel.com/luan-schwartz-s-projects/unibus-frontend'
            />
            <ProjectCard
              title='UniBus'
              languages='Next.js • TypeScript • MySQL'
              description='Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.'
              imageUrl='/images/projeto_unibus.jpeg'
              link='https://vercel.com/luan-schwartz-s-projects/unibus-frontend'
            />
            <ProjectCard
              title='UniBus'
              languages='Next.js • TypeScript • MySQL'
              description='Sistema de gerenciamento de transporte universitário com acompanhamento de rotas, horários e reserva de assentos.'
              imageUrl='/images/projeto_unibus.jpeg'
              link='https://vercel.com/luan-schwartz-s-projects/unibus-frontend'
            />
          </div>
          <Flex alignItems='center' justifyContent='center' mt='3.2rem'>
            <Button
              onClick={() => router.push('/projetos')}
              bg='SurfaceContainerLow'
              p='1.2rem 2.4rem !important'
              borderRadius='5rem'
              border='1px solid'
              borderColor='SurfaceVariant'
              justifyContent='center'
              alignItems='center'
              cursor='pointer'
              display='inline-flex'
              className={styles.secondaryButton}
            >
              Ver todos os projetos
              <svg
                aria-hidden='true'
                className={styles.secondaryIcon}
                width='18'
                height='18'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.8'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <path d='M5 12h14' />
                <path d='m12 5 7 7-7 7' />
              </svg>
            </Button>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}
