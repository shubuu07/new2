import { View, Text, StatusBar } from 'react-native'
import FastImage from 'react-native-fast-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import { normalizeModerately } from '../../../constants/theme'
import { comingSoon } from '../../../constants/images'
const JobScreen = () => {
    return (
        <SafeAreaView className="flex-1 bg-white">
            <StatusBar barStyle={"dark-content"} showHideTransition={"fade"} translucent backgroundColor={'transparent'} />
            <View className='flex-1 justify-center items-center' >
                <FastImage source={comingSoon} style={{ width: normalizeModerately(320), height: normalizeModerately(320) }} resizeMode='contain' />
            </View>
        </SafeAreaView>
    )
}
export default JobScreen
