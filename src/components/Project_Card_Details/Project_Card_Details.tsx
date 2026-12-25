import { A, Box, Flex, Text, Span } from '@nexpy/design-system'
import Image from 'next/image'
import styles from './Project_Card_Details.module.css'

export type ProjectStatus = 'Backend' | 'Frontend' | 'Fullstack' | 'API'

export type ProjectCardDetailsProps = {
  title: string
  languages: string
  description: string
  imageUrl: string
  link: string
  repository_Link: string
  status?: ProjectStatus[]
  ano: string
}

const ProjectCardDetails = ({
  title,
  languages,
  description,
  imageUrl,
  link,
  repository_Link,
  status,
  ano,
}: ProjectCardDetailsProps) => {
  return (
    <Box
      className={styles.projectCard}
      p='2.4rem'
      gap='1.6rem'
      borderRadius='1.2rem'
      bg='SurfaceContainerLow'
      border='1px solid'
      borderColor='SurfaceVariant'
    >
      <Flex direction='column' gap='1.6rem' alignItems='stretch'>
        <Box
          border='1px solid'
          borderColor='SurfaceVariant'
          borderRadius='0.8rem'
          overflow='hidden'
          alignItems='center'
          justifyContent='center'
          display='flex'
          style={{ width: '100%', height: '176px' }}
        >
          <Image
            className={styles.projectImage}
            src={imageUrl}
            alt={`${title} image`}
            width={343}
            height={176}
          />
        </Box>

        <Flex gap='0.8rem' direction='column' alignItems='stretch'>
          <Flex
            alignSelf='stretch'
            justifyContent='space-between'
            alignItems='center'
            gap='1.2rem'
            style={{ width: '100%' }}
          >
            <Text
              fontSize='2rem !important'
              lineHeight='2.8rem'
              letterSpacing='0rem'
              fontWeight='600'
              color='InverseSurface'
            >
              {title}
            </Text>

            <Flex
              alignItems='center'
              justifyContent='flex-end'
              gap='0.8rem'
              color='Secondary'
            >
              {status?.map(s => (
                <Span
                  key={s}
                  fontSize='1.2rem !important'
                  lineHeight='1.6rem'
                  letterSpacing='0.03rem'
                  fontWeight='500'
                  color='Secondary'
                >
                  {s}
                </Span>
              ))}
              ·
              <Text
                fontSize='1.2rem !important'
                lineHeight='1.6rem'
                letterSpacing='0.03rem'
                fontWeight='500'
                color='Secondary'
              >
                {ano}
              </Text>
            </Flex>
          </Flex>

          <Text
            fontSize='1.2rem !important'
            fontFamily='Source Code Pro, monospace'
            lineHeight='1.6rem'
            letterSpacing='0.03rem'
            fontWeight='500'
            color='Secondary'
          >
            {languages}
          </Text>
        </Flex>

        <Text
          fontSize='1.4rem !important'
          lineHeight='2rem'
          letterSpacing='0rem'
          fontWeight='400'
          color='DarkSurface'
        >
          {description}
        </Text>

        <Flex direction='column' gap='0.8rem' alignItems='flex-start'>
          <hr
            style={{
              width: '100%',
              margin: 0,
              border: 0,
              borderTop: '1px solid #1E3256',
            }}
          />
          <Flex
            alignSelf='stretch'
            alignItems='center'
            justifyContent='space-between'
            style={{ width: '100%' }}
          >
            <A
              className={styles.projectLink}
              href={link}
              target='_blank'
              rel='noopener noreferrer'
              color='Secondary'
              fontSize='1.3rem !important'
              lineHeight='1.8rem'
              letterSpacing='0.02rem'
              fontWeight='500'
            >
              Ver projeto
              <svg
                aria-hidden='true'
                className={styles.projectLinkIcon}
                width='13'
                height='13'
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
            </A>
            <A
              className={styles.projectLink}
              href={repository_Link}
              target='_blank'
              rel='noopener noreferrer'
              color='DarkSurface'
              fontSize='1.3rem !important'
              lineHeight='1.8rem'
              letterSpacing='0.02rem'
              fontWeight='500'
            >
              Repositórios
              <svg
                aria-hidden='true'
                className={styles.projectLinkIcon}
                width='13'
                height='13'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.8'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <path d='M14 3h7v7' />
                <path d='M10 14 21 3' />
                <path d='M21 14v7H3V3h7' />
              </svg>
            </A>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  )
}

export default ProjectCardDetails
