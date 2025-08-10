import { View } from 'react-native';
import FastImage from 'react-native-fast-image'
import CustomText from '../../Helper/CustomText'
import { normalizeHeight } from '../../constants/theme'
const HomeBanner = ({ image, title, description }) => {
    return (
        <View className='w-full justify-center items-center px-4' style={{ height: normalizeHeight(150) }}>
            <FastImage source={image} style={{ width: '100%', height: '100%', borderRadius: 12, resizeMode: 'cover' }} />
            <View className='absolute bottom-3 p-5 space-y-1.5' >
                <CustomText className='text-white font-lexBold text-center' variant={"h4"}>{title}</CustomText>
                <CustomText className='text-white font-lex tracking-normal text-center' fontSize={9}>{description}</CustomText>
            </View>
        </View>
    )
}
export default HomeBanner
