import Image from 'next/image'
import { Box, Flex, Text } from '@nexpy/design-system'
import styles from './Language_Card.module.css'

export type LanguageCardProps = {
  title: string
  icon: string
}

const LanguageCard = ({ title, icon }: LanguageCardProps) => {
  return (
    <div className={styles.enter}>
      <Box
        className={styles.card}
        p='1.6rem 3.4rem'
        gap='1.6rem'
        borderRadius='1.6rem'
        bg='SurfaceContainerLow'
        border='1px solid'
        borderColor='SurfaceVariant'
      >
        <Flex direction='column' gap='1.6rem' alignItems='center'>
          <Image src={icon} alt={`${title} icon`} width={28} height={28} />
          <Text
            fontSize='1.4rem !important'
            lineHeight='2.4rem'
            letterSpacing='0rem'
            fontWeight='500'
            color='InverseSurface'
          >
            {title}
          </Text>
        </Flex>
      </Box>
    </div>
  )
}

export default LanguageCard
