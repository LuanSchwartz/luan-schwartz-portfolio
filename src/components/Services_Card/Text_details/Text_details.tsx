import { customTheme } from "@/theme/theme";
import {Flex, Text} from "@nexpy/design-system"
import { FaRegCheckCircle } from "react-icons/fa";

export type TextDetailsProps = {
    details_Text: string
}

const Text_details = ({details_Text}: TextDetailsProps) => {
    return (
        <>
        <Flex gap='0.8rem'>
            <FaRegCheckCircle color={customTheme.colors.Secondary} size='1.6rem' />
        <Text
                fontSize='1.4rem !important'
                lineHeight='2rem !important'
                letterSpacing='0rem'
                fontWeight='400'
                color='InverseSurface'
                
                >{details_Text}</Text>
                </Flex>
        </>
    )
}

export default Text_details