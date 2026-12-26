import { Box, Flex, Text } from "@nexpy/design-system"
import Text_details from "./Text_details/Text_details";
import { customTheme } from "@/theme/theme";
import { IconType } from "react-icons";
import styles from "./Service_Card.module.css";

export type ServiceCardProps = {
    title: string
    subtitle:string
    details_Text:string[]
    icon: IconType
}

const Service_Card = ({title, subtitle, details_Text, icon: Icon}: ServiceCardProps) => {
    return (
        <>
        <Flex 
        className={styles.card}
        direction='column'
        p='3.2rem'
        gap='2.4rem'
        bg='SurfaceContainerLow'
        border='solid 1px'
        borderColor='SurfaceVariant'
        borderRadius='0.8rem'>
            <Flex direction='column' gap='1.6rem'>
                <Flex direction='column'>
            <Box
                display='flex'
                alignItems='center'
                justifyContent='center'
                bg='SurfaceContainerHigh'
                border='solid 1px'
                borderColor='Secondary'
                borderRadius='0.6rem'
                w='4.8rem'
                h='4.8rem'
                mb='1.6rem'
                >
                <Icon size='2.4rem' color={customTheme.colors.Secondary} />
                </Box>

            <Text
            fontSize='2rem !important'
            lineHeight='2.8rem !important'
            letterSpacing='0rem !important'
            fontWeight='600'
            color='InverseSurface'
            >{title}</Text>
            </Flex>
        <Flex direction='column'>
            <Text
            fontSize='1.4rem !important'
            lineHeight='2rem !important'
            letterSpacing='0rem !important'
            fontWeight='400'
            color='DarkSurface'
            >{subtitle}</Text>
            </Flex>
            </Flex>
<Flex direction='column'>
            <hr
            style={{
              width: '100%',
              margin: 0,
              border: 0,
              borderTop: '1px solid #1E3256',
            }}
          />

            <Flex direction='column' gap='0.8rem' mt='1.6rem'>
            {details_Text.map((detail, index) => (
                <Text_details key={index} details_Text={detail} />
            ))}
            </Flex>
            </Flex>
        </Flex>

        </>
    )
}

export default Service_Card
