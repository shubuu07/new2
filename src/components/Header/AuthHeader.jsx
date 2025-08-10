import { View } from 'react-native';
import CustomText from '../../Helper/CustomText'

const AuthHeader = ({ title, subtitle }) => {
    return (
        <View className='py-4 space-y-1' >
            <CustomText className='text-primary font-lexBold' variant={"h3"}>{title}</CustomText>
            <CustomText className='text-black font-lex tracking-normal' variant={"h7"}>{subtitle}</CustomText>
        </View>
    )
}

export default AuthHeader
